import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "travel-explorer:favourites";

/* Two snapshots within ~100 m with the same name are the same place, even if
   one was saved from a direct URL (coordinate id) and the other from search
   (OpenStreetMap id). */
const SAME_PLACE_EPSILON = 0.001;

const entryId = (entry) => (typeof entry === "string" ? entry : entry.id);

const isSamePlace = (entry, place) =>
  typeof entry !== "string" &&
  Boolean(entry) &&
  (entry.id === place.id ||
    (entry.name === place.name &&
      Number.isFinite(entry.lat) &&
      Number.isFinite(entry.lon) &&
      Math.abs(entry.lat - place.lat) < SAME_PLACE_EPSILON &&
      Math.abs(entry.lon - place.lon) < SAME_PLACE_EPSILON));

function readStoredFavourites() {
  if (typeof window === "undefined") return [];

  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        typeof item === "string" ||
        (item &&
          typeof item.id === "string" &&
          typeof item.name === "string" &&
          Number.isFinite(item.lat) &&
          Number.isFinite(item.lon))
    );
  } catch {
    return [];
  }
}

function persistFavourites(entries) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    /* Storage full or disabled: favourites still work for this session. */
  }
}

/**
 * Saved favourites, persisted to LocalStorage and synced across tabs.
 *
 * Curated destinations are stored as plain id strings ("bali") exactly as
 * before. Dynamically discovered places need a snapshot so the favourites page
 * can render them later, so they are stored as objects:
 * `{ id, kind: "place", name, country, lat, lon, image }`.
 */
export function useFavourites() {
  const [entries, setEntries] = useState(readStoredFavourites);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === STORAGE_KEY) setEntries(readStoredFavourites());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((next) => {
    setEntries(next);
    persistFavourites(next);
  }, []);

  const remove = useCallback(
    (id) => update(entries.filter((entry) => entryId(entry) !== id)),
    [entries, update]
  );

  const isFavourite = useCallback(
    (id) => entries.some((entry) => entryId(entry) === id),
    [entries]
  );

  /** True when a discovered place is already saved (by id or by place match). */
  const isPlaceFavourite = useCallback(
    (place) => entries.some((entry) => isSamePlace(entry, place)),
    [entries]
  );

  /** Curated destination: store just the id. */
  const toggleDestination = useCallback(
    (id) => {
      if (isFavourite(id)) {
        remove(id);
      } else {
        update([...entries, id]);
      }
    },
    [entries, isFavourite, remove, update]
  );

  /** Dynamic place: store the snapshot so the card survives without the API. */
  const togglePlace = useCallback(
    (place) => {
      const alreadySaved = entries.some((entry) => isSamePlace(entry, place));
      if (alreadySaved) {
        update(entries.filter((entry) => !isSamePlace(entry, place)));
      } else {
        update([
          ...entries,
          {
            id: place.id,
            kind: "place",
            name: place.name,
            country: place.country ?? "",
            lat: place.lat,
            lon: place.lon,
            image: place.image ?? null,
          },
        ]);
      }
    },
    [entries, update]
  );

  const clearFavourites = useCallback(() => update([]), [update]);

  /* Stable reference while favourites are unchanged, so context consumers
     (every heart button) do not re-render on unrelated state updates. */
  return useMemo(
    () => ({
      entries,
      count: entries.length,
      isFavourite,
      isPlaceFavourite,
      toggleDestination,
      togglePlace,
      clearFavourites,
    }),
    [
      entries,
      isFavourite,
      isPlaceFavourite,
      toggleDestination,
      togglePlace,
      clearFavourites,
    ]
  );
}
