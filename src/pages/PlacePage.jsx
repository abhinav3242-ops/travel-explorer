import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  MapPin,
  RefreshCw,
} from "lucide-react";
import { usePlaceDetails } from "../lib/useGlobalDiscovery.js";
import { formatCoords } from "../lib/formatCoords.js";
import { wikivoyageUrl } from "../lib/wikipedia.js";
import FavouriteButton from "../components/FavouriteButton.jsx";
import SmartImage from "../components/SmartImage.jsx";
import "./PlacePage.css";

function LoadingBlock({ lines = 3 }) {
  return (
    <div className="place__skeleton" aria-hidden="true">
      {Array.from({ length: lines }, (_, index) => (
        <span key={index} style={{ width: `${92 - index * 14}%` }} />
      ))}
    </div>
  );
}

function ErrorBlock({ title, message, onRetry }) {
  return (
    <div className="place__state" role="alert">
      <p className="place__state-title">{title}</p>
      <p className="place__state-copy">{message}</p>
      <button type="button" className="place__retry" onClick={onRetry}>
        <RefreshCw size={13} strokeWidth={1.8} aria-hidden="true" />
        Try again
      </button>
    </div>
  );
}

/**
 * Dynamic destination page for a place discovered through worldwide search.
 * Overview and attractions come from Wikipedia; nothing is invented when the
 * APIs have no data.
 */
export default function PlacePage({ place }) {
  const { name, country, lat, lon } = place;
  const { overview, attractions, retry } = usePlaceDetails({ name, lat, lon });
  /* Remember which image failed: navigating to another place resets it. */
  const [failedImage, setFailedImage] = useState(null);

  const overviewData = overview.data;
  const heroImage = overviewData?.image;
  const showHeroImage = Boolean(heroImage) && failedImage !== heroImage;
  const snapshot = {
    id: place.id,
    name,
    country,
    lat,
    lon,
    image: heroImage ?? null,
  };

  return (
    <article className="place" aria-labelledby="place-title">
      <header className="place__hero">
        {showHeroImage && (
          <>
            <img
              src={heroImage}
              alt=""
              className="place__hero-image"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={() => setFailedImage(heroImage)}
            />
            <div className="place__hero-scrim" aria-hidden="true" />
          </>
        )}

        <div className="container place__hero-content">
          <a className="place__back" href="#explore">
            <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
            Back to explore
          </a>
          <p className="place__eyebrow">
            <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
            {country || "Worldwide discovery"}
          </p>
          <h1 className="place__title" id="place-title">
            {name}
          </h1>
          {overview.status === "success" && overviewData?.description && (
            <p className="place__tagline">{overviewData.description}</p>
          )}
          <div className="place__hero-actions">
            <FavouriteButton place={snapshot} variant="hero" />
            <span className="place__coords">{formatCoords(lat, lon)}</span>
          </div>
        </div>
      </header>

      <div className="container place__body">
        <div className="place__main">
          <section className="place__section" aria-labelledby="place-about">
            <p className="eyebrow">The place</p>
            <h2 className="section-title place__section-title" id="place-about">
              About {name}
            </h2>

            {overview.status === "loading" && <LoadingBlock lines={4} />}

            {overview.status === "error" && (
              <ErrorBlock
                title="Couldn't load the overview"
                message={overview.error}
                onRetry={retry}
              />
            )}

            {overview.status === "success" &&
              (overviewData ? (
                <>
                  <p className="place__prose">{overviewData.extract}</p>
                  <a
                    className="text-link"
                    href={overviewData.pageUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read on Wikipedia
                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </>
              ) : (
                <div className="place__state">
                  <p className="place__state-title">No overview available</p>
                  <p className="place__state-copy">
                    Wikipedia has no article for this place yet, so there is
                    nothing to quote here. The coordinates and map links on the
                    right are real OpenStreetMap data.
                  </p>
                </div>
              ))}
          </section>

          <section className="place__section" aria-labelledby="place-attractions">
            <p className="eyebrow">Don't miss</p>
            <h2 className="section-title place__section-title" id="place-attractions">
              Nearby attractions
            </h2>

            {attractions.status === "loading" && (
              <div className="place__attraction-skeletons" aria-hidden="true">
                <LoadingBlock lines={2} />
                <LoadingBlock lines={2} />
              </div>
            )}

            {attractions.status === "error" && (
              <ErrorBlock
                title="Couldn't load nearby attractions"
                message={attractions.error}
                onRetry={retry}
              />
            )}

            {attractions.status === "success" &&
              (attractions.items.length > 0 ? (
                <ul className="place__attractions">
                  {attractions.items.map((attraction) => (
                    <li key={attraction.id} className="place-attraction">
                      <a
                        className="place-attraction__link"
                        href={attraction.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="place-attraction__media">
                          {attraction.image ? (
                            <SmartImage
                              src={attraction.image}
                              alt=""
                              className="place-attraction__image"
                              fallbackLabel={attraction.title}
                            />
                          ) : (
                            <span className="place-attraction__fallback" aria-hidden="true">
                              <Compass size={18} strokeWidth={1.5} />
                            </span>
                          )}
                        </span>
                        <span className="place-attraction__body">
                          <span className="place-attraction__title">
                            {attraction.title}
                            <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                          </span>
                          <span className="place-attraction__extract">
                            {attraction.extract}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="place__state">
                  <p className="place__state-title">Nothing notable nearby</p>
                  <p className="place__state-copy">
                    Wikipedia has no geotagged articles within 10 km. The map
                    link on the right is a good next step.
                  </p>
                </div>
              ))}
          </section>
        </div>

        <aside className="place__aside" aria-label="Place facts">
          <div className="place__facts">
            <h2 className="place__facts-title">Good to know</h2>
            <dl className="place__fact-list">
              <div className="place__fact">
                <dt>
                  <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                  Coordinates
                </dt>
                <dd>{formatCoords(lat, lon)}</dd>
              </div>
              <div className="place__fact">
                <dt>Country</dt>
                <dd>{country || "Not specified"}</dd>
              </div>
              {overviewData?.title && (
                <div className="place__fact">
                  <dt>
                    <BookOpen size={15} strokeWidth={1.7} aria-hidden="true" />
                    Wikipedia article
                  </dt>
                  <dd>{overviewData.title}</dd>
                </div>
              )}
            </dl>

            <div className="place__aside-links">
              <a
                className="place__aside-link"
                href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=12/${lat}/${lon}`}
                target="_blank"
                rel="noreferrer"
              >
                Open in OpenStreetMap
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <a
                className="place__aside-link"
                href={wikivoyageUrl(overviewData?.title ?? name)}
                target="_blank"
                rel="noreferrer"
              >
                Travel guide on Wikivoyage
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>

            <p className="place__source-note">
              Discovered via OpenStreetMap search. Photos and text ©
              Wikipedia contributors, licensed CC BY-SA.
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
}
