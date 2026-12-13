/** Human-readable coordinates, eg. "38.72°N, 9.14°W". */

const LAT_LIMIT = 90;
const LON_LIMIT = 180;

const toFiniteNumber = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : null;
};

/** True only for finite, in-range latitude/longitude pairs. */
export function hasValidCoords(lat, lon) {
  const latitude = toFiniteNumber(lat);
  const longitude = toFiniteNumber(lon);
  return (
    latitude !== null &&
    longitude !== null &&
    Math.abs(latitude) <= LAT_LIMIT &&
    Math.abs(longitude) <= LON_LIMIT
  );
}

/**
 * Format a coordinate pair for display.
 * Invalid or missing values never throw and never render "NaN";
 * they return a neutral fallback string instead.
 */
export function formatCoords(lat, lon, fallback = "Coordinates unavailable") {
  if (!hasValidCoords(lat, lon)) return fallback;

  const latitude = toFiniteNumber(lat);
  const longitude = toFiniteNumber(lon);
  const latPart = `${Math.abs(latitude).toFixed(2)}°${latitude >= 0 ? "N" : "S"}`;
  const lonPart = `${Math.abs(longitude).toFixed(2)}°${longitude >= 0 ? "E" : "W"}`;
  return `${latPart}, ${lonPart}`;
}
