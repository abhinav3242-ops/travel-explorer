/**
 * Destination overview and nearby attractions from Wikipedia.
 *
 * Free and keyless. The Action API needs `origin=*` to allow CORS from the
 * browser. Responses are cached for the session to stay polite.
 * Content is CC BY-SA: https://www.wikipedia.org/
 */

/* VITE_WIKI_LANGUAGE selects the Wikipedia edition ("en" by default);
   tolerate values like "EN", "en-US" or "en_US". */
const WIKI_LANGUAGE =
  String(import.meta.env?.VITE_WIKI_LANGUAGE || "en")
    .trim()
    .toLowerCase()
    .split(/[-_]/)[0] || "en";
const WIKI_ORIGIN = `https://${WIKI_LANGUAGE}.wikipedia.org`;
const WIKI_API = `${WIKI_ORIGIN}/w/api.php`;

const overviewCache = new Map();
const attractionsCache = new Map();

const wikiPageUrl = (title) =>
  `${WIKI_ORIGIN}/wiki/${encodeURIComponent(title.replaceAll(" ", "_"))}`;

async function wikiQuery(params, signal) {
  const url = `${WIKI_API}?${new URLSearchParams({
    format: "json",
    formatversion: "2",
    origin: "*",
    ...params,
  }).toString()}`;

  const response = await fetch(url, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Wikipedia request failed (${response.status})`);
  }
  return response.json();
}

const pagesOf = (data) => Object.values(data?.query?.pages ?? {});

const GEO_FALLBACK_MAX_METERS = 5000;

const normaliseTitle = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Loose name match (accent-insensitive, shared word) for the geo fallback. */
function titlesOverlap(query, title) {
  const q = normaliseTitle(query);
  const t = normaliseTitle(title);
  if (t.includes(q) || q.includes(t)) return true;
  const queryWords = new Set(q.split(/[^a-z0-9]+/).filter((word) => word.length >= 4));
  return t.split(/[^a-z0-9]+/).some((word) => queryWords.has(word));
}

/**
 * Find the best article title for a place.
 * Exact title (with redirects) first, so searching a country never resolves to
 * its capital. Only when that fails do we fall back to the nearest geotagged
 * article, and only if it is genuinely close (< 5 km) and plausibly the same
 * place by name.
 */
async function findArticleTitle({ name, lat, lon, signal }) {
  const data = await wikiQuery(
    { action: "query", titles: name, redirects: "1" },
    signal
  );
  const direct = pagesOf(data).find((page) => !page.missing);
  if (direct?.title) return direct.title;

  if (Number.isFinite(lat) && Number.isFinite(lon)) {
    const geo = await wikiQuery(
      {
        action: "query",
        list: "geosearch",
        gscoord: `${lat}|${lon}`,
        gsradius: "10000",
        gslimit: "5",
      },
      signal
    );
    const nearest = geo?.query?.geosearch?.[0];
    if (
      nearest?.title &&
      nearest.dist <= GEO_FALLBACK_MAX_METERS &&
      titlesOverlap(name, nearest.title)
    ) {
      return nearest.title;
    }
  }

  return null;
}

/**
 * Overview for a place: short description, intro extract and lead image.
 * Returns null when Wikipedia has no article (never invents content).
 */
export async function getPlaceOverview({ name, lat, lon, signal }) {
  const cacheKey = `${name}:${lat}:${lon}`;
  if (overviewCache.has(cacheKey)) return overviewCache.get(cacheKey);

  const title = await findArticleTitle({ name, lat, lon, signal });
  if (!title) {
    overviewCache.set(cacheKey, null);
    return null;
  }

  const data = await wikiQuery(
    {
      action: "query",
      titles: title,
      redirects: "1",
      prop: "extracts|pageimages|description|coordinates",
      exintro: "1",
      explaintext: "1",
      piprop: "thumbnail",
      pithumbsize: "1600",
    },
    signal
  );
  const page = pagesOf(data).find((item) => !item.missing);
  if (!page) {
    overviewCache.set(cacheKey, null);
    return null;
  }

  const overview = {
    title: page.title,
    description: page.description ?? "",
    extract: page.extract ?? "",
    image: page.thumbnail?.source ?? null,
    pageUrl: wikiPageUrl(page.title),
    coords: page.coordinates?.[0]
      ? { lat: page.coordinates[0].lat, lon: page.coordinates[0].lon }
      : null,
  };
  overviewCache.set(cacheKey, overview);
  return overview;
}

/* Geosearch returns every geotagged article, including historical events and
   transport stops. Hide those rather than presenting them as attractions. */
const NON_ATTRACTION_TITLE =
  /\b(incident|rebellion|siege|battle|war|massacre|earthquake|treaty|agreement|station|line|district|province|prefecture|municipality|county|list of)\b/i;

const truncate = (text, max) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

/**
 * Notable nearby places from Wikipedia's geosearch, nearest first.
 * Pages without any intro extract are skipped rather than faked.
 */
export async function getNearbyAttractions({
  lat,
  lon,
  excludeTitle = "",
  signal,
  limit = 6,
}) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return [];

  const cacheKey = `${lat}:${lon}:${limit}:${excludeTitle.toLowerCase()}`;
  if (attractionsCache.has(cacheKey)) return attractionsCache.get(cacheKey);

  const data = await wikiQuery(
    {
      action: "query",
      generator: "geosearch",
      ggscoord: `${lat}|${lon}`,
      ggsradius: "10000",
      ggslimit: "30",
      prop: "pageimages|extracts|coordinates",
      exintro: "1",
      explaintext: "1",
      exlimit: "max",
      piprop: "thumbnail",
      pithumbsize: "480",
    },
    signal
  );

  const excluded = excludeTitle.toLowerCase();
  const attractions = pagesOf(data)
    .filter((page) => {
      const title = page.title ?? "";
      if (!page.extract || page.extract.length < 40) return false;
      if (title.toLowerCase() === excluded) return false;
      if (NON_ATTRACTION_TITLE.test(title)) return false;
      return true;
    })
    .sort((a, b) => (a.index ?? 99) - (b.index ?? 99))
    .slice(0, limit)
    .map((page) => ({
      id: `wiki-${page.pageid}`,
      title: page.title,
      extract: truncate(page.extract, 190),
      image: page.thumbnail?.source ?? null,
      url: wikiPageUrl(page.title),
    }));

  attractionsCache.set(cacheKey, attractions);
  return attractions;
}

/** Wikivoyage is a practical, honest travel-guide link for a place. */
export function wikivoyageUrl(title) {
  return `https://en.wikivoyage.org/wiki/${encodeURIComponent(
    title.replaceAll(" ", "_")
  )}`;
}

export const WIKIPEDIA_COPYRIGHT_URL = "https://www.wikipedia.org/";
