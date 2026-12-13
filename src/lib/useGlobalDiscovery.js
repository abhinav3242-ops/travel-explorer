import { useEffect, useState } from "react";
import { searchPlaces } from "./globalSearch.js";
import { getNearbyAttractions, getPlaceOverview } from "./wikipedia.js";

const SEARCH_DEBOUNCE_MS = 550;
const IDLE = { status: "idle", results: [], error: null };
const LOADING = { status: "loading", results: [], error: null };

/**
 * Debounced worldwide place search for the Explore input.
 * Keeps the last result for the active query; stale queries are aborted.
 */
export function useGlobalSearch(query) {
  const [nonce, setNonce] = useState(0);
  const [state, setState] = useState({ key: "", ...IDLE });

  const trimmed = query.trim();
  const activeKey = trimmed.length >= 2 ? trimmed.toLowerCase() : "";

  useEffect(() => {
    if (!activeKey) return undefined;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setState({ key: activeKey, ...LOADING });
      try {
        const results = await searchPlaces(activeKey, {
          signal: controller.signal,
        });
        setState({ key: activeKey, status: "success", results, error: null });
      } catch (error) {
        if (error.name === "AbortError") return;
        setState({
          key: activeKey,
          status: "error",
          results: [],
          error: error.message || "Worldwide search is unavailable right now",
        });
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [activeKey, nonce]);

  const current =
    state.key === activeKey
      ? state
      : activeKey
        ? LOADING
        : IDLE;

  const retry = () => {
    setState({ key: "", ...IDLE });
    setNonce((value) => value + 1);
  };

  return { ...current, query: trimmed, retry };
}

/**
 * Wikipedia overview + nearby attractions for a dynamic place page.
 * Each resource loads independently so one failure never blanks the page.
 */
export function usePlaceDetails({ name, lat, lon }) {
  const [nonce, setNonce] = useState(0);
  const [overviewState, setOverviewState] = useState({ key: "", status: "idle", data: null, error: null });
  const [attractionsState, setAttractionsState] = useState({ key: "", status: "idle", items: [], error: null });

  const paramsKey = `${name}|${lat}|${lon}|${nonce}`;

  useEffect(() => {
    const controller = new AbortController();

    getPlaceOverview({ name, lat, lon, signal: controller.signal })
      .then((data) =>
        setOverviewState({ key: paramsKey, status: "success", data, error: null })
      )
      .catch((error) => {
        if (error.name === "AbortError") return;
        setOverviewState({
          key: paramsKey,
          status: "error",
          data: null,
          error: error.message || "Could not load the destination overview",
        });
      });

    return () => controller.abort();
  }, [paramsKey, name, lat, lon]);

  useEffect(() => {
    const controller = new AbortController();

    getNearbyAttractions({ lat, lon, excludeTitle: name, signal: controller.signal })
      .then((items) =>
        setAttractionsState({ key: paramsKey, status: "success", items, error: null })
      )
      .catch((error) => {
        if (error.name === "AbortError") return;
        setAttractionsState({
          key: paramsKey,
          status: "error",
          items: [],
          error: error.message || "Could not load nearby attractions",
        });
      });

    return () => controller.abort();
  }, [paramsKey, name, lat, lon]);

  const overview =
    overviewState.key === paramsKey
      ? overviewState
      : { status: "loading", data: null, error: null };

  const attractions =
    attractionsState.key === paramsKey
      ? attractionsState
      : { status: "loading", items: [], error: null };

  const retry = () => setNonce((value) => value + 1);

  return { overview, attractions, retry };
}
