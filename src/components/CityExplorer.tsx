"use client";

import { useState } from "react";
import type { City, SortOption } from "@/types/city";
import { filterCitiesByName, sortCities } from "@/lib/cityFilters";
import CityFilters from "./CityFilters";
import CityList from "./CityList";

type CityExplorerProps = {
  cities: City[];
};

export default function CityExplorer({ cities }: CityExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("default");

  const filteredCities = filterCitiesByName(cities, searchQuery);
  const visibleCities = sortCities(filteredCities, sortOption);

  return (
    <>
      <CityFilters
        searchQuery={searchQuery}
        sortOption={sortOption}
        onSearchQueryChange={setSearchQuery}
        onSortOptionChange={setSortOption}
      />

      <section aria-labelledby="city-list-heading">
        <h2 id="city-list-heading">Lista miast ({visibleCities.length})</h2>
        <CityList cities={visibleCities} />
      </section>
    </>
  );
}
