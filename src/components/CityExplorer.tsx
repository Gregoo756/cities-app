"use client";

import Link from "next/link";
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
  const [favoriteCityIds, setFavoriteCityIds] = useState<number[]>([]);

  const visibleCities = getVisibleCities(cities, {
    searchQuery,
    selectedContinent,
    sortOption,
  });

  const isAtlantisSearch = searchQuery.trim().toLowerCase() === "atlantis";

  function toggleFavoriteCity(cityId: number) {
    setFavoriteCityIds((currentIds) =>
      currentIds.includes(cityId)
        ? currentIds.filter((id) => id !== cityId)
        : [...currentIds, cityId],
    );
  }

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
        <p>
          Ulubione miasta: <strong>{favoriteCityIds.length}</strong>
        </p>
        {isAtlantisSearch ? (
          <p>
            Atlantyda zatonęła dawno temu…{" "}
            <Link href="/cities/atlantis">Zobacz, co po niej zostało</Link>
          </p>
        ) : (
          <CityList
            cities={visibleCities}
            favoriteCityIds={favoriteCityIds}
            onToggleFavorite={toggleFavoriteCity}
          />
        )}
      </section>
    </>
  );
}
