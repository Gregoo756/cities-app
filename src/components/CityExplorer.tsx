"use client";

import { useState } from "react";
import type { City } from "@/types/city";
import { filterCitiesByName } from "@/lib/cityFilters";
import CityFilters from "./CityFilters";
import CityList from "./CityList";

type CityExplorerProps = {
  cities: City[];
};

export default function CityExplorer({ cities }: CityExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const visibleCities = filterCitiesByName(cities, searchQuery);

  return (
    <>
      <CityFilters
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />

      <section aria-labelledby="city-list-heading">
        <h2 id="city-list-heading">Lista miast ({visibleCities.length})</h2>
        <CityList cities={visibleCities} />
      </section>
    </>
  );
}
