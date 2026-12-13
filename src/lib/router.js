/**
 * Tiny hash-based router helpers.
 * Routes are eg. "#/" (home), "#/destination/bali", "#/favourites" and
 * "#/place/Kyoto?lat=35.01&lon=135.77&country=Japan" for dynamic places.
 * Any hash that is not a route ("#explore", "#categories") is treated as an
 * in-page anchor on the home page, so the existing section links keep working.
 * Hash routing keeps the site a static bundle with no server rewrites.
 */

const LAT_LIMIT = 90;
const LON_LIMIT = 180;

/** decodeURIComponent throws on malformed input: never let a bad URL crash. */
function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** Parse a query-string coordinate; anything non-numeric becomes NaN. */
function parseCoordinate(searchParams, key, limit) {
  if (!searchParams.has(key)) return NaN;
  const value = Number(searchParams.get(key));
  return Number.isFinite(value) && Math.abs(value) <= limit ? value : NaN;
}

export function parseHash(hash) {
  const raw = (hash ?? "").replace(/^#/, "");
  const [path, queryString = ""] = raw.split("?");
  const searchParams = new URLSearchParams(queryString);
  const anchor = path && path !== "/" ? path : null;

  if (!path || path === "/" || !path.startsWith("/")) {
    /* Explore filters ride along on the home anchors: "#explore?q=bali". */
    return {
      name: "home",
      params: {
        query: searchParams.get("q") ?? "",
        category: searchParams.get("category"),
      },
      anchor,
    };
  }

  const segments = path.split("/").filter(Boolean);

  if (segments[0] === "destination" && segments[1]) {
    return { name: "destination", params: { id: safeDecode(segments[1]) } };
  }

  if (segments[0] === "favourites") {
    return { name: "favourites", params: {} };
  }

  if (segments[0] === "place" && segments[1]) {
    const lat = parseCoordinate(searchParams, "lat", LAT_LIMIT);
    const lon = parseCoordinate(searchParams, "lon", LON_LIMIT);
    const validCoords = Number.isFinite(lat) && Number.isFinite(lon);
    if (!validCoords) return { name: "not-found", params: {} };

    return {
      name: "place",
      params: {
        id: searchParams.get("id") || `place-${lat.toFixed(3)}-${lon.toFixed(3)}`,
        name: safeDecode(segments[1]),
        country: searchParams.get("country") ?? "",
        lat,
        lon,
      },
    };
  }

  return { name: "not-found", params: {} };
}

export function destinationHref(id) {
  return `#/destination/${encodeURIComponent(id)}`;
}

/**
 * URL for a dynamically discovered place (from OpenStreetMap).
 * Missing or invalid coordinates are omitted rather than crashing; the
 * place route then shows the not-found page instead of a broken map link.
 */
export function placeHref({ id, name, country = "", lat, lon }) {
  const latitude = Number(lat);
  const longitude = Number(lon);
  const hasCoords =
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    Math.abs(latitude) <= LAT_LIMIT &&
    Math.abs(longitude) <= LON_LIMIT;

  const params = new URLSearchParams();
  if (hasCoords) {
    params.set("lat", latitude.toFixed(5));
    params.set("lon", longitude.toFixed(5));
  }
  if (country) params.set("country", country);
  if (id) params.set("id", id);

  const query = params.toString();
  return `#/place/${encodeURIComponent(name ?? "Unknown place")}${query ? `?${query}` : ""}`;
}

export const homeHref = "#/";
export const favouritesHref = "#/favourites";

/**
 * Home URL that lands on the Explore section with filters applied, eg.
 * "#explore?q=kyoto&category=cities". Destination category tags link here,
 * and App mirrors the live search box and chips into the same shape so
 * filtered views can be shared, reloaded and reached with back/forward.
 */
export function exploreHref({ query = "", category = null } = {}) {
  const params = new URLSearchParams();
  const trimmed = (query ?? "").trim();
  if (trimmed) params.set("q", trimmed);
  if (category) params.set("category", category);

  const search = params.toString();
  return search ? `#explore?${search}` : "#explore";
}
