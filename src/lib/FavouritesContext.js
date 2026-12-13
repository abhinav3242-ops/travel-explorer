import { createContext, useContext } from "react";

/**
 * Shares the favourites state (src/lib/useFavourites.js) with every card,
 * detail page and the navbar without prop drilling.
 */
export const FavouritesContext = createContext(null);

export function useFavouritesContext() {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavouritesContext must be used inside <FavouritesContext.Provider>");
  }
  return context;
}
