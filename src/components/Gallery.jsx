import { useState } from "react";
import SmartImage from "./SmartImage.jsx";
import Lightbox from "./Lightbox.jsx";
import "./Gallery.css";

/**
 * Editorial photo grid. Every tile opens the shared Lightbox viewer.
 */
export default function Gallery({ items, label = "Photo gallery" }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <ul className="gallery" aria-label={label}>
        {items.map((item, index) => (
          <li key={`${item.caption}-${index}`} className="gallery__item">
            <button
              type="button"
              className="gallery__button"
              aria-label={`Open photo: ${item.caption}`}
              onClick={() => setOpenIndex(index)}
            >
              <SmartImage
                src={item.src}
                alt={item.alt}
                className="gallery__image"
                width={item.width}
                height={item.height}
                fallbackLabel={item.caption}
              />
              <span className="gallery__caption" aria-hidden="true">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox
          items={items}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
