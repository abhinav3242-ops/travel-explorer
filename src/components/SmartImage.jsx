import { useState } from "react";
import { Compass } from "lucide-react";

/**
 * Image with a graceful fallback: if the photograph fails to load,
 * an elegant placeholder is rendered instead of a broken image.
 */
export default function SmartImage({
  src,
  alt,
  className = "",
  fallbackLabel = "Travel Explorer",
  loading = "lazy",
  decoding = "async",
  ...rest
}) {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <div
        className={`smart-fallback ${className}`}
        role="img"
        aria-label={alt || fallbackLabel}
      >
        <Compass size={22} aria-hidden="true" />
        <span>{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      onError={() => setHasFailed(true)}
      {...rest}
    />
  );
}
