import { useState } from "react";
import { ArrowUpRight, Heart, MapPin } from "lucide-react";
import { getDestinationById } from "../data/destinations.js";
import { placeHref } from "../lib/router.js";
import { formatCoords } from "../lib/formatCoords.js";
import { useFavouritesContext } from "../lib/FavouritesContext.js";
import DestinationCard from "../components/DestinationCard.jsx";
import FavouriteButton from "../components/FavouriteButton.jsx";
import SmartImage from "../components/SmartImage.jsx";
import "./FavouritesPage.css";

/** Card for a dynamically discovered place saved as a snapshot. */
function FavouritePlaceCard({ place, headingLevel = 2 }) {
  const href = placeHref(place);
  const Heading = `h${headingLevel}`;

  return (
    <article className="destination-card favourite-place">
      <div className="destination-card__media">
        <a
          className="destination-card__media-link"
          href={href}
          tabIndex={-1}
          aria-hidden="true"
        >
          {place.image ? (
            <SmartImage
              src={place.image}
              alt=""
              className="destination-card__image"
              fallbackLabel={place.name}
            />
          ) : (
            <span className="favourite-place__fallback">
              <MapPin size={22} strokeWidth={1.5} aria-hidden="true" />
              <span>{place.country || "Worldwide"}</span>
            </span>
          )}
        </a>
        <FavouriteButton place={place} variant="icon" />
      </div>
      <div className="destination-card__body">
        <p className="destination-card__country">
          {place.country || "Worldwide discovery"}
        </p>
        <Heading className="destination-card__name">
          <a href={href}>{place.name}</a>
        </Heading>
        <p className="destination-card__description">
          Discovered place · {formatCoords(place.lat, place.lon)}
        </p>
        <a className="destination-card__cta" href={href}>
          Explore
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function FavouritesPage() {
  const { entries, clearFavourites } = useFavouritesContext();
  const [confirmingClear, setConfirmingClear] = useState(false);

  const savedItems = entries
    .map((entry) => {
      if (typeof entry === "string") {
        const destination = getDestinationById(entry);
        return destination ? { type: "destination", key: entry, destination } : null;
      }
      return { type: "place", key: entry.id, place: entry };
    })
    .filter(Boolean);

  /* Two-step clear: the first click asks, the second one clears. */
  const handleClear = () => {
    if (!confirmingClear) {
      setConfirmingClear(true);
      return;
    }
    clearFavourites();
    setConfirmingClear(false);
  };

  return (
    <section className="section favourites-page" aria-labelledby="favourites-title">
      <div className="container">
        <div className="favourites-page__head">
          <div>
            <p className="eyebrow">Your Collection</p>
            <h1 className="section-title favourites-page__title" id="favourites-title">
              Favourites
            </h1>
          </div>
          <p className="section-lead favourites-page__lead">
            The places you have saved, kept nearby for whenever the next trip is
            worth planning.
          </p>
        </div>

        {savedItems.length > 0 ? (
          <>
            <div className="favourites-page__meta">
              <p role="status">
                {savedItems.length === 1
                  ? "1 destination saved"
                  : `${savedItems.length} destinations saved`}
              </p>
              <button
                type="button"
                className={`favourites-page__clear ${
                  confirmingClear ? "favourites-page__clear--confirming" : ""
                }`}
                onClick={handleClear}
                onBlur={() => setConfirmingClear(false)}
              >
                {confirmingClear ? "Confirm clear?" : "Clear favourites"}
              </button>
            </div>

            <div className="favourites-page__grid">
              {savedItems.map((item) =>
                item.type === "destination" ? (
                  <DestinationCard
                    key={item.key}
                    destination={item.destination}
                    headingLevel={2}
                  />
                ) : (
                  <FavouritePlaceCard key={item.key} place={item.place} headingLevel={2} />
                )
              )}
            </div>
          </>
        ) : (
          <div className="favourites-page__empty">
            <span className="favourites-page__empty-icon" aria-hidden="true">
              <Heart size={26} strokeWidth={1.4} />
            </span>
            <h2>Nothing saved yet</h2>
            <p>
              Tap the heart on any destination card, or inside a destination
              page, to build your own shortlist.
            </p>
            <a className="favourites-page__empty-link" href="#featured">
              Start exploring
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
