import { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "./SmartImage.jsx";
import "./CategoryCard.css";

/* Memoised: category data is static and props rarely change. */
function CategoryCard({ category, onSelect, active = false }) {
  const { name, caption, image, alt, width, height } = category;

  return (
    <button
      type="button"
      className="category-card"
      aria-pressed={active}
      onClick={() => onSelect?.(category.id)}
    >
      <SmartImage
        src={image}
        alt={alt}
        className="category-card__image"
        width={width}
        height={height}
        fallbackLabel={name}
      />
      <span className="category-card__shade" aria-hidden="true" />
      <span className="category-card__content">
        <span className="category-card__text">
          <span className="category-card__name">{name}</span>
          <span className="category-card__caption">{caption}</span>
        </span>
        <span className="category-card__arrow" aria-hidden="true">
          <ArrowUpRight size={14} strokeWidth={1.8} />
        </span>
      </span>
    </button>
  );
}

export default memo(CategoryCard);
