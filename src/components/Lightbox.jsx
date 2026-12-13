import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SmartImage from "./SmartImage.jsx";
import "./Lightbox.css";

/**
 * Modal photo viewer for the Gallery.
 * Keyboard: Escape closes, ArrowLeft/ArrowRight navigate.
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const item = items[index];

  const goPrev = useCallback(
    () => onNavigate((index - 1 + items.length) % items.length),
    [index, items.length, onNavigate]
  );
  const goNext = useCallback(
    () => onNavigate((index + 1) % items.length),
    [index, items.length, onNavigate]
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "ArrowRight") {
        goNext();
      } else if (event.key === "Tab") {
        /* Keep keyboard focus inside the modal dialog. */
        const focusable = [closeRef.current, prevRef.current, nextRef.current].filter(
          Boolean
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const current = document.activeElement;

        if (!focusable.includes(current)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && current === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && current === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, goPrev, goNext]);

  if (!item) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer">
      <div className="lightbox__backdrop" onClick={onClose} aria-hidden="true" />
      <button
        ref={closeRef}
        type="button"
        className="lightbox__close"
        onClick={onClose}
        aria-label="Close photo viewer"
      >
        <X size={20} aria-hidden="true" />
      </button>

      <div className="lightbox__stage">
        <button
          ref={prevRef}
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={goPrev}
          aria-label="Previous photo"
        >
          <ChevronLeft size={24} aria-hidden="true" />
        </button>

        <figure className="lightbox__figure">
          <SmartImage
            key={item.src}
            src={item.src}
            alt={item.alt}
            className="lightbox__image"
            loading="eager"
            fallbackLabel={item.caption}
          />
          <figcaption className="lightbox__caption">
            <span>{item.caption}</span>
            <span className="lightbox__count" aria-live="polite">
              {index + 1} / {items.length}
            </span>
          </figcaption>
        </figure>

        <button
          ref={nextRef}
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={goNext}
          aria-label="Next photo"
        >
          <ChevronRight size={24} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
