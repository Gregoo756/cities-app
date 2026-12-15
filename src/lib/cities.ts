import citiesData from "@/data/cities.json";
import type { City } from "@/types/city";

export const cities: City[] = citiesData;

export function getContinents(cityList: City[]): string[] {
  // A Set keeps only unique values, so every continent appears once
  return Array.from(new Set(cityList.map((city) => city.continent)));
}
