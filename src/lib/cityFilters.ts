import type { City, SortOption } from "@/types/city";

type CityListOptions = {
  searchQuery: string;
  selectedContinent: string;
  sortOption: SortOption;
};

export function filterCitiesByName(cities: City[], searchQuery: string): City[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return cities.filter((city) =>
    city.name.toLowerCase().includes(normalizedQuery),
  );
}

export function filterCitiesByContinent(
  cities: City[],
  selectedContinent: string,
): City[] {
  if (selectedContinent === "all") {
    return cities;
  }

  return cities.filter((city) => city.continent === selectedContinent);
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

export function getVisibleCities(
  cities: City[],
  { searchQuery, selectedContinent, sortOption }: CityListOptions,
): City[] {
  const citiesFromContinent = filterCitiesByContinent(cities, selectedContinent);
  const matchingCities = filterCitiesByName(citiesFromContinent, searchQuery);

  return sortCities(matchingCities, sortOption);
}
