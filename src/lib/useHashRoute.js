import { useEffect, useState } from "react";
import { parseHash } from "./router.js";

/**
 * Current hash route, re-parsed whenever the hash changes.
 * Returns `{ name, params }` from src/lib/router.js.
 */
export function useHashRoute() {
  const [route, setRoute] = useState(() =>
    typeof window === "undefined"
      ? { name: "home", params: {} }
      : parseHash(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}
