import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Compass,
  MapPin,
} from "lucide-react";
import { categories } from "../data/categories.js";
import { getRelatedDestinations } from "../data/destinations.js";
import { exploreHref, favouritesHref, homeHref } from "../lib/router.js";
import SmartImage from "../components/SmartImage.jsx";
import FavouriteButton from "../components/FavouriteButton.jsx";
import Gallery from "../components/Gallery.jsx";
import DestinationCard from "../components/DestinationCard.jsx";
import "./DestinationDetail.css";

const categoryName = (id) =>
  categories.find((category) => category.id === id)?.name ?? id;

export default function DestinationDetail({ destination }) {
  /* Keyed by destination id, so the fallback resets when navigating. */
  const [heroFailure, setHeroFailure] = useState({ id: null, failed: false });
  const heroFailed = heroFailure.id === destination.id && heroFailure.failed;
  const related = getRelatedDestinations(destination);

  return (
    <article className="detail" aria-labelledby="detail-title">
      <header className="detail__hero">
        {heroFailed ? (
          <div className="detail__hero-fallback smart-fallback" role="img" aria-label={destination.alt}>
            <Compass size={26} aria-hidden="true" />
            <span>{destination.name}</span>
          </div>
        ) : (
          <img
            src={destination.image}
            alt={destination.alt}
            className="detail__hero-image"
            width={destination.width}
            height={destination.height}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onError={() => setHeroFailure({ id: destination.id, failed: true })}
          />
        )}
        <div className="detail__hero-scrim" aria-hidden="true" />

        <div className="container detail__hero-content">
          <a className="detail__back" href={homeHref}>
            <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
            Back to all destinations
          </a>

          <p className="detail__eyebrow">
            <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
            {destination.country} · {destination.region}
          </p>
          <h1 className="detail__title" id="detail-title">
            {destination.name}
          </h1>
          <p className="detail__tagline">{destination.tagline}</p>

          <div className="detail__hero-actions">
            <FavouriteButton destination={destination} variant="hero" />
            <button
              type="button"
              className="detail__hero-link"
              onClick={() =>
                document
                  .getElementById("detail-gallery")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              View the gallery
              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className="container detail__body">
        <div className="detail__main">
          <section className="detail__section" aria-labelledby="detail-about">
            <p className="eyebrow">The place</p>
            <h2 className="section-title detail__section-title" id="detail-about">
              About {destination.name}
            </h2>
            {destination.longDescription.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="detail__prose">
                {paragraph}
              </p>
            ))}
          </section>

          <section className="detail__section" id="detail-gallery" aria-labelledby="detail-photos">
            <p className="eyebrow">Photographs</p>
            <h2 className="section-title detail__section-title" id="detail-photos">
              Seen from here
            </h2>
            <Gallery items={destination.gallery} label={`${destination.name} photo gallery`} />
          </section>

          <section className="detail__section" aria-labelledby="detail-attractions">
            <p className="eyebrow">Don't miss</p>
            <h2 className="section-title detail__section-title" id="detail-attractions">
              Attractions
            </h2>
            <ul className="detail__attractions">
              {destination.attractions.map((attraction) => (
                <li key={attraction.name} className="attraction-card">
                  <div className="attraction-card__media">
                    <SmartImage
                      src={attraction.image}
                      alt={attraction.alt}
                      className="attraction-card__image"
                      width={attraction.width}
                      height={attraction.height}
                      fallbackLabel={attraction.name}
                    />
                  </div>
                  <div className="attraction-card__body">
                    <h3 className="attraction-card__name">{attraction.name}</h3>
                    <p className="attraction-card__description">{attraction.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="detail__aside" aria-label="Destination facts">
          <div className="detail__facts">
            <h2 className="detail__facts-title">Good to know</h2>
            <dl className="detail__fact-list">
              <div className="detail__fact">
                <dt>
                  <CalendarDays size={15} strokeWidth={1.7} aria-hidden="true" />
                  Best time
                </dt>
                <dd>{destination.bestTime}</dd>
              </div>
              <div className="detail__fact">
                <dt>
                  <Clock3 size={15} strokeWidth={1.7} aria-hidden="true" />
                  Ideal stay
                </dt>
                <dd>{destination.idealStay}</dd>
              </div>
              <div className="detail__fact">
                <dt>
                  <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                  Location
                </dt>
                <dd>
                  {destination.name}, {destination.country}
                  <span className="detail__coords">
                    {Math.abs(destination.coords.lat).toFixed(2)}°
                    {destination.coords.lat >= 0 ? "N" : "S"},{" "}
                    {Math.abs(destination.coords.lng).toFixed(2)}°
                    {destination.coords.lng >= 0 ? "E" : "W"}
                  </span>
                </dd>
              </div>
            </dl>

            <div className="detail__tags" aria-label="Travel styles">
              {destination.categories.map((categoryId) => (
                <a
                  key={categoryId}
                  className="detail__tag"
                  href={exploreHref({ category: categoryId })}
                >
                  {categoryName(categoryId)}
                </a>
              ))}
            </div>

            <a className="detail__aside-link" href={favouritesHref}>
              Browse your favourites
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section detail__related" aria-labelledby="detail-related">
          <div className="container">
            <div className="detail__related-head">
              <div>
                <p className="eyebrow">Keep wandering</p>
                <h2 className="section-title" id="detail-related">
                  You might also like
                </h2>
              </div>
              <a className="text-link" href={homeHref}>
                All destinations
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
            <div className="detail__related-grid">
              {related.map((item) => (
                <DestinationCard key={item.id} destination={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
