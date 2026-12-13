import { Heart } from "lucide-react";
import { useFavouritesContext } from "../lib/FavouritesContext.js";
import "./FavouriteButton.css";

/**
 * Heart toggle for a destination or a dynamically discovered place.
 * `variant="icon"` floats over imagery, `variant="hero"` is the labelled
 * button used on detail pages.
 *
 * Pass `destination` for the curated 11 or `place` (a snapshot with id, name,
 * country, lat, lon) for places discovered through worldwide search.
 */
export default function FavouriteButton({ destination, place, variant = "icon" }) {
  const { isFavourite, isPlaceFavourite, toggleDestination, togglePlace } =
    useFavouritesContext();
  const target = place ?? destination;
  const saved = place ? isPlaceFavourite(place) : isFavourite(target.id);
  const label = saved
    ? `Remove ${target.name} from favourites`
    : `Save ${target.name} to favourites`;

  const handleClick = () => {
    if (place) {
      togglePlace(place);
    } else {
      toggleDestination(destination.id);
    }
  };

  return (
    <button
      type="button"
      className={`favourite-button favourite-button--${variant} ${
        saved ? "favourite-button--saved" : ""
      }`}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      <Heart
        size={16}
        strokeWidth={1.8}
        fill={saved ? "currentColor" : "none"}
        aria-hidden="true"
      />
      {variant === "hero" && (
        <span>{saved ? "Saved to favourites" : "Save to favourites"}</span>
      )}
    </button>
  );
}
