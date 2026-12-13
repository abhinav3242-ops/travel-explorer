import { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "./SmartImage.jsx";
import FavouriteButton from "./FavouriteButton.jsx";
import { destinationHref } from "../lib/router.js";
import "./DestinationCard.css";

/**
 * Destination card. `headingLevel` keeps the document outline correct:
 * h3 inside sections, h2 on pages where the cards are top-level content.
 * Memoised: the destination objects are static module data.
 */
function DestinationCard({ destination, headingLevel = 3 }) {
  const { id, name, country, description, image, alt, width, height } = destination;
  const href = destinationHref(id);
  const Heading = `h${headingLevel}`;

  return (
    <article className="destination-card">
      <div className="destination-card__media">
        <a
          className="destination-card__media-link"
          href={href}
          tabIndex={-1}
          aria-hidden="true"
        >
          <SmartImage
            src={image}
            alt={alt}
            className="destination-card__image"
            width={width}
            height={height}
            fallbackLabel={name}
          />
        </a>
        <FavouriteButton
          destination={destination}
          variant="icon"
        />
      </div>
      <div className="destination-card__body">
        <p className="destination-card__country">{country}</p>
        <Heading className="destination-card__name">
          <a href={href}>{name}</a>
        </Heading>
        <p className="destination-card__description">{description}</p>
        <a className="destination-card__cta" href={href}>
          Discover
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default memo(DestinationCard);
