import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import FeaturedDestinations from "./sections/FeaturedDestinations.jsx";
import ExploreCategories from "./sections/ExploreCategories.jsx";
import ExploreDestinations from "./sections/ExploreDestinations.jsx";
import TravelInspiration from "./sections/TravelInspiration.jsx";
import { getDestinationById } from "./data/destinations.js";
import { useHashRoute } from "./lib/useHashRoute.js";
import { useFavourites } from "./lib/useFavourites.js";
import { FavouritesContext } from "./lib/FavouritesContext.js";
import { exploreHref, parseHash } from "./lib/router.js";

/* Sub-pages are code-split: the home page ships in the initial chunk and each
   route loads its own small chunk on first visit. */
const DestinationDetail = lazy(() => import("./pages/DestinationDetail.jsx"));
const PlacePage = lazy(() => import("./pages/PlacePage.jsx"));
const FavouritesPage = lazy(() => import("./pages/FavouritesPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const SITE_TITLE = "Travel Explorer: Discover the world";
const SITE_DESCRIPTION =
  "Travel Explorer: discover remarkable destinations around the world, from Bali to the Swiss Alps.";

/** Keep the document title and meta description in sync with the route. */
function setDocumentMeta({ title, description }) {
  document.title = title;
  const tag = document.querySelector('meta[name="description"]');
  if (tag) tag.setAttribute("content", description);
}

export default function App() {
  const route = useHashRoute();
  const favourites = useFavourites();
  /* Explore filters are initialised from the hash URL (#explore?q=..&category=..)
     so shared links and reloads open with the same filtered view. */
  const [query, setQuery] = useState(() => route.params?.query ?? "");
  const [category, setCategory] = useState(() => route.params?.category ?? null);
  const lastRoute = useRef(route);

  /* URL -> state: back/forward, in-page anchors, shared links and reloads all
     arrive as hashchange events. */
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash);
      if (next.name !== "home") return;
      setQuery(next.params.query ?? "");
      setCategory(next.params.category ?? null);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  /* State -> URL: the Explore filters are mirrored back into the hash.
     replaceState does not fire hashchange, so this never loops. */
  const applyFilters = useCallback(
    (nextQuery, nextCategory) => {
      setQuery(nextQuery);
      setCategory(nextCategory);
      if (route.name !== "home") return;
      const href = exploreHref({ query: nextQuery, category: nextCategory });
      if (window.location.hash !== href) {
        window.history.replaceState(null, "", href);
      }
    },
    [route.name]
  );

  /** Scroll to the Explore section, going home first when needed. */
  const jumpToExplore = useCallback(() => {
    const target = document.getElementById("explore");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = "#explore";
    }
  }, []);

  /** Jump to the Explore section and run a search from the hero or navbar. */
  const searchFromAnywhere = useCallback(
    (nextQuery) => {
      const next = typeof nextQuery === "string" ? nextQuery : query;
      if (document.getElementById("explore")) {
        applyFilters(next, category);
        jumpToExplore();
      } else {
        /* Off the home page: navigate with the search in the URL so the
           route change cannot drop it. */
        window.location.hash = exploreHref({ query: next, category });
      }
      setTimeout(() => {
        document.getElementById("explore-search")?.focus({ preventScroll: true });
      }, 380);
    },
    [applyFilters, category, jumpToExplore, query]
  );

  /** Category cards both filter the collection and scroll to it. */
  const selectCategory = useCallback(
    (categoryId) => {
      applyFilters(query, category === categoryId ? null : categoryId);
      jumpToExplore();
    },
    [applyFilters, category, query, jumpToExplore]
  );

  const handleQueryChange = useCallback(
    (value) => applyFilters(value, category),
    [applyFilters, category]
  );

  const handleCategoryChange = useCallback(
    (next) => applyFilters(query, next),
    [applyFilters, query]
  );

  /* Route changes: reset scroll, focus content, land on in-page anchors. */
  useEffect(() => {
    const previous = lastRoute.current;
    lastRoute.current = route;
    const changed =
      previous.name !== route.name || previous.params?.id !== route.params?.id;
    const anchorId = route.name === "home" ? route.anchor : null;
    const target =
      anchorId && anchorId !== "top" ? document.getElementById(anchorId) : null;

    if (target) {
      const frame = requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      if (changed) document.getElementById("main")?.focus({ preventScroll: true });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    if (changed) document.getElementById("main")?.focus({ preventScroll: true });
    return undefined;
  }, [route]);

  /* Per-route document title and meta description. */
  useEffect(() => {
    if (route.name === "destination") {
      const destination = getDestinationById(route.params.id);
      setDocumentMeta(
        destination
          ? {
              title: `${destination.name} · Travel Explorer`,
              description: `${destination.name}, ${destination.country}: ${destination.description}`,
            }
          : { title: "Not found · Travel Explorer", description: SITE_DESCRIPTION }
      );
    } else if (route.name === "place") {
      setDocumentMeta({
        title: `${route.params.name} · Travel Explorer`,
        description: `Discover ${route.params.name}${
          route.params.country ? `, ${route.params.country}` : ""
        }: overview, nearby attractions, photos and travel links from Wikipedia and OpenStreetMap.`,
      });
    } else if (route.name === "favourites") {
      setDocumentMeta({
        title: "Favourites · Travel Explorer",
        description:
          "The destinations and discovered places you have saved, kept in your browser for your next trip.",
      });
    } else if (route.name === "not-found") {
      setDocumentMeta({
        title: "Not found · Travel Explorer",
        description: SITE_DESCRIPTION,
      });
    } else {
      setDocumentMeta({ title: SITE_TITLE, description: SITE_DESCRIPTION });
    }
  }, [route]);

  let page = null;
  if (route.name === "destination") {
    const destination = getDestinationById(route.params.id);
    page = destination ? (
      <DestinationDetail destination={destination} />
    ) : (
      <NotFoundPage />
    );
  } else if (route.name === "place") {
    page = <PlacePage place={route.params} />;
  } else if (route.name === "favourites") {
    page = <FavouritesPage />;
  } else if (route.name === "not-found") {
    page = <NotFoundPage />;
  }
  /* Reset the boundary and suspense state whenever the route changes. */
  const routeKey = `${route.name}:${route.params?.id ?? ""}:${route.params?.lat ?? ""}:${route.params?.lon ?? ""}`;

  return (
    <FavouritesContext.Provider value={favourites}>
      <div className="page" id="top">
        <a
          className="skip-link"
          href="#main"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("main")?.focus();
            document.getElementById("main")?.scrollIntoView();
          }}
        >
          Skip to content
        </a>
        <Navbar
          onSearch={() => searchFromAnywhere()}
          activeRoute={route.name}
        />
        <main id="main" tabIndex={-1}>
          {page ? (
            <ErrorBoundary key={routeKey}>
              <Suspense
                fallback={
                  <div className="route-loading" role="status">
                    <span className="sr-only">Loading page…</span>
                  </div>
                }
              >
                {page}
              </Suspense>
            </ErrorBoundary>
          ) : (
            <>
              <HeroSection onSearch={searchFromAnywhere} />
              <FeaturedDestinations />
              <ExploreCategories
                activeCategory={category}
                onSelectCategory={selectCategory}
              />
              <ExploreDestinations
                query={query}
                onQueryChange={handleQueryChange}
                category={category}
                onCategoryChange={handleCategoryChange}
              />
              <TravelInspiration />
            </>
          )}
        </main>
        <Footer />
      </div>
    </FavouritesContext.Provider>
  );
}
