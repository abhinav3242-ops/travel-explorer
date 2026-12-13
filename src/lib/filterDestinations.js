/**
 * Pure filtering logic for the Explore section.
 * Kept free of JSX/asset imports so it is trivially testable.
 */
export function filterDestinations(destinations, { query = "", category = null } = {}) {
  const needle = query.trim().toLowerCase();

  return destinations.filter((destination) => {
    const matchesCategory =
      !category || destination.categories.includes(category);

    const matchesQuery =
      !needle ||
      [destination.name, destination.country, destination.region]
        .join(" ")
        .toLowerCase()
        .includes(needle);

    return matchesCategory && matchesQuery;
  });
}
