"use client";

import { useState } from "react";
import type { City, SortOption } from "@/types/city";
import { getVisibleCities } from "@/lib/cityFilters";
import CityFilters from "./CityFilters";
import CityList from "./CityList";

type CityExplorerProps = {
  cities: City[];
  continents: string[];
};

export default function CityExplorer({ cities, continents }: CityExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedContinent, setSelectedContinent] = useState("all");
  const [sortOption, setSortOption] = useState<SortOption>("default");

  const visibleCities = getVisibleCities(cities, {
    searchQuery,
    selectedContinent,
    sortOption,
  });

  return (
    <>
      <CityFilters
        continents={continents}
        searchQuery={searchQuery}
        selectedContinent={selectedContinent}
        sortOption={sortOption}
        onSearchQueryChange={setSearchQuery}
        onContinentChange={setSelectedContinent}
        onSortOptionChange={setSortOption}
      />

      <section aria-labelledby="city-list-heading">
        <h2 id="city-list-heading">Lista miast ({visibleCities.length})</h2>
        <CityList cities={visibleCities} />
      </section>
    </>
  );
}
