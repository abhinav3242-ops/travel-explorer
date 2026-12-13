import { ArrowUpRight, Globe2, MapPin, SearchX } from "lucide-react";
import { useGlobalSearch } from "../lib/useGlobalDiscovery.js";
import { placeHref } from "../lib/router.js";
import { OSM_COPYRIGHT_URL } from "../lib/globalSearch.js";
import { WIKIPEDIA_COPYRIGHT_URL } from "../lib/wikipedia.js";
import "./GlobalPlaceResults.css";

const SKELETON_ROWS = [0, 1, 2, 3];

/**
 * Worldwide city/country results under the Explore search input.
 * Everything comes from Nominatim + Wikipedia; failures are shown honestly.
 */
export default function GlobalPlaceResults({ query }) {
  const { status, results, error, retry } = useGlobalSearch(query);

  if (status === "idle") return null;

  return (
    <div className="global-results" aria-busy={status === "loading"}>
      <div className="global-results__head">
        <p className="global-results__title">
          <Globe2 size={14} strokeWidth={1.8} aria-hidden="true" />
          Worldwide discovery
          {status === "success" && results.length > 0 && (
            <span className="global-results__badge">{results.length}</span>
          )}
        </p>
        <p className="global-results__hint">Cities and countries beyond the collection</p>
      </div>

      {/* Persistent live region: announces search progress to screen readers. */}
      <p className="sr-only" role="status">
        {status === "loading"
          ? "Searching places worldwide…"
          : status === "error"
            ? "Worldwide search failed"
            : status === "success"
              ? `${results.length} ${results.length === 1 ? "place" : "places"} found worldwide`
              : ""}
      </p>

      {status === "loading" && (
        <div className="global-results__list" aria-hidden="true">
          {SKELETON_ROWS.map((row) => (
            <div key={row} className="global-place global-place--skeleton">
              <span className="global-place__skeleton-pin" />
              <span className="global-place__skeleton-lines">
                <span />
                <span />
              </span>
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="global-results__state" role="alert">
          <p className="global-results__state-title">Worldwide search failed</p>
          <p className="global-results__state-copy">{error}</p>
          <button type="button" className="global-results__retry" onClick={retry}>
            Try again
          </button>
        </div>
      )}

      {status === "success" && results.length === 0 && (
        <div className="global-results__state">
          <SearchX size={20} strokeWidth={1.6} aria-hidden="true" />
          <p className="global-results__state-title">No places found</p>
          <p className="global-results__state-copy">
            Nothing matched “{query}”. Try a different spelling, or a nearby
            larger city.
          </p>
        </div>
      )}

      {status === "success" && results.length > 0 && (
        <ul className="global-results__list">
          {results.map((place) => (
            <li key={place.id}>
              <a className="global-place" href={placeHref(place)}>
                <span className="global-place__pin" aria-hidden="true">
                  <MapPin size={15} strokeWidth={1.8} />
                </span>
                <span className="global-place__text">
                  <span className="global-place__name">{place.name}</span>
                  <span className="global-place__meta">
                    {[place.country, place.region].filter(Boolean).join(" · ") ||
                      "Worldwide"}
                  </span>
                </span>
                <span className="global-place__kind">{place.kind}</span>
                <ArrowUpRight
                  className="global-place__arrow"
                  size={15}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      )}

      <p className="global-results__credit">
        Place data ©{" "}
        <a href={OSM_COPYRIGHT_URL} target="_blank" rel="noreferrer">
          OpenStreetMap contributors
        </a>{" "}
        · Photos &amp; text from{" "}
        <a href={WIKIPEDIA_COPYRIGHT_URL} target="_blank" rel="noreferrer">
          Wikipedia
        </a>{" "}
        (CC BY-SA)
      </p>
    </div>
  );
}
