import type { City, SortOption } from "@/types/city";

export function filterCitiesByName(cities: City[], searchQuery: string): City[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return cities.filter((city) =>
    city.name.toLowerCase().includes(normalizedQuery),
  );
}

export function sortCities(cities: City[], sortOption: SortOption): City[] {
  // Copy first, because sort() changes the array it is called on
  const sortedCities = [...cities];

  switch (sortOption) {
    case "name-asc":
      return sortedCities.sort((firstCity, secondCity) =>
        firstCity.name.localeCompare(secondCity.name, "pl"),
      );
    case "cost-asc":
      return sortedCities.sort(
        (firstCity, secondCity) => firstCity.dailyCost - secondCity.dailyCost,
      );
    case "cost-desc":
      return sortedCities.sort(
        (firstCity, secondCity) => secondCity.dailyCost - firstCity.dailyCost,
      );
    case "default":
      return sortedCities;
  }
}
