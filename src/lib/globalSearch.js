/**
 * Worldwide place search via Nominatim (OpenStreetMap).
 *
 * Free and keyless. Usage policy: max 1 request/second, identify the app,
 * cache results and never bulk-query. We debounce in the hook, throttle here
 * and keep an in-memory cache for the session.
 * https://operations.osmfoundation.org/policies/nominatim/
 */

const NOMINATIM_SEARCH_URL = "https://nominatim.openstreetmap.org/search";
const MIN_INTERVAL_MS = 1100;
const CACHE_LIMIT = 60;

const cache = new Map();
let lastRequestAt = 0;
let queue = Promise.resolve();

const wait = (ms, signal) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortError());
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(abortError());
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });

const abortError = () =>
  typeof DOMException === "function"
    ? new DOMException("The operation was aborted.", "AbortError")
    : Object.assign(new Error("The operation was aborted."), { name: "AbortError" });

/**
 * Serialise requests so two searches never hit Nominatim within 1s.
 * Aborted searches are dropped before they consume a request slot.
 */
function throttledFetch(url, { signal } = {}) {
  const run = queue.then(async () => {
    if (signal?.aborted) throw abortError();
    const waitMs = Math.max(0, lastRequestAt + MIN_INTERVAL_MS - Date.now());
    if (waitMs > 0) await wait(waitMs, signal);
    lastRequestAt = Date.now();
    return fetch(url, { signal, headers: { Accept: "application/json" } });
  });
  queue = run.catch(() => {});
  return run;
}

const PLACE_CATEGORIES = new Set(["place", "boundary"]);
const PLACE_KINDS = new Set([
  "city",
  "town",
  "village",
  "hamlet",
  "municipality",
  "suburb",
  "island",
  "country",
  "state",
  "region",
  "county",
  "administrative",
]);

/** Turn one Nominatim result into the shape the UI uses, or null. */
function normalisePlace(item) {
  const category = item.category ?? item.class;
  const kind = item.addresstype ?? item.type;
  if (!PLACE_CATEGORIES.has(category) || !PLACE_KINDS.has(kind)) return null;

  const name =
    item.name ||
    item.address?.[kind] ||
    item.display_name?.split(",")[0]?.trim();
  const lat = Number(item.lat);
  const lon = Number(item.lon);
  if (!name || !Number.isFinite(lat) || !Number.isFinite(lon)) return null;

  return {
    id: `osm-${item.osm_type}-${item.osm_id}`,
    name,
    country: item.address?.country ?? "",
    region: item.address?.state ?? item.address?.county ?? "",
    kind: kind === "administrative" ? "place" : kind,
    lat,
    lon,
  };
}

function cacheResults(key, results) {
  cache.set(key, results);
  if (cache.size > CACHE_LIMIT) {
    cache.delete(cache.keys().next().value);
  }
}

/**
 * Search cities, towns and countries by free text.
 * Returns a de-duplicated, normalised array (may be empty).
 */
export async function searchPlaces(query, { signal, limit = 6 } = {}) {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const cacheKey = `${limit}:${trimmed.toLowerCase()}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const params = new URLSearchParams({
    format: "jsonv2",
    q: trimmed,
    addressdetails: "1",
    limit: String(Math.max(limit * 2, 10)),
    "accept-language": "en",
  });

  const response = await throttledFetch(
    `${NOMINATIM_SEARCH_URL}?${params.toString()}`,
    { signal }
  );
  if (!response.ok) {
    throw new Error(`Worldwide search failed (${response.status})`);
  }

  const items = await response.json();
  const seen = new Set();
  const results = [];
  for (const item of items) {
    const place = normalisePlace(item);
    if (place && !seen.has(place.id)) {
      seen.add(place.id);
      results.push(place);
    }
    if (results.length >= limit) break;
  }

  cacheResults(cacheKey, results);
  return results;
}

/** Nominatim's required attribution target. */
export const OSM_COPYRIGHT_URL = "https://www.openstreetmap.org/copyright";
