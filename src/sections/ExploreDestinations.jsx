import { useMemo } from "react";
import { Compass, Search, X } from "lucide-react";
import { categories } from "../data/categories.js";
import { destinations } from "../data/destinations.js";
import { filterDestinations } from "../lib/filterDestinations.js";
import DestinationCard from "../components/DestinationCard.jsx";
import GlobalPlaceResults from "../components/GlobalPlaceResults.jsx";
import "./ExploreDestinations.css";

export default function ExploreDestinations({
  query = "",
  onQueryChange,
  category = null,
  onCategoryChange,
}) {
  const results = useMemo(
    () => filterDestinations(destinations, { query, category }),
    [query, category]
  );

  const hasActiveFilters = query.trim() !== "" || category !== null;

  const clearAll = () => {
    onQueryChange?.("");
    onCategoryChange?.(null);
  };

  return (
    <section className="section explore" id="explore" aria-labelledby="explore-title">
      <div className="container">
        <div className="explore__head">
          <div>
            <p className="eyebrow">Explore All Destinations</p>
            <h2 className="section-title" id="explore-title">
              The full collection
            </h2>
          </div>
          <p className="section-lead explore__lead">
            Every destination in the collection, searchable by name, country or
            region and filterable by the kind of trip you are after.
          </p>
        </div>

        <form
          className="explore__toolbar"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="explore__search">
            <Search className="explore__search-icon" size={16} aria-hidden="true" />
            <label className="sr-only" htmlFor="explore-search">
              Search destinations by name, country or region
            </label>
            <input
              id="explore-search"
              name="explore-search"
              type="search"
              placeholder="Search by destination, country or region…"
              autoComplete="off"
              value={query}
              onChange={(event) => onQueryChange?.(event.target.value)}
            />
            {query !== "" && (
              <button
                type="button"
                className="explore__search-clear"
                aria-label="Clear search"
                onClick={() => onQueryChange?.("")}
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="explore__chips" role="group" aria-label="Filter by category">
            <button
              type="button"
              className={`explore__chip ${category === null ? "explore__chip--active" : ""}`}
              aria-pressed={category === null}
              onClick={() => onCategoryChange?.(null)}
            >
              All
            </button>
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`explore__chip ${category === item.id ? "explore__chip--active" : ""}`}
                aria-pressed={category === item.id}
                onClick={() => onCategoryChange?.(category === item.id ? null : item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </form>

        <GlobalPlaceResults query={query} />

        <p className="explore__count" role="status">
          {results.length === destinations.length
            ? `Showing all ${results.length} destinations`
            : `Showing ${results.length} of ${destinations.length} destinations`}
        </p>

        {results.length > 0 ? (
          <div className="explore__grid">
            {results.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            ))}
          </div>
        ) : (
          <div className="explore__empty">
            <span className="explore__empty-icon" aria-hidden="true">
              <Compass size={26} strokeWidth={1.4} />
            </span>
            <h3 className="explore__empty-title">No destinations match</h3>
            <p className="explore__empty-copy">
              Nothing in the collection fits that combination yet. Try a
              different search or clear the filters.
            </p>
            {hasActiveFilters && (
              <button type="button" className="explore__empty-reset" onClick={clearAll}>
                Clear search & filters
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
