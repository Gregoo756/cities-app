import type { City } from "@/types/city";
import CityCard from "./CityCard";
import styles from "./CityList.module.css";

type CityListProps = {
  cities: City[];
  favoriteCityIds: number[];
  onToggleFavorite: (cityId: number) => void;
};

export default function CityList({
  cities,
  favoriteCityIds,
  onToggleFavorite,
}: CityListProps) {
  if (cities.length === 0) {
    return (
      <p className={styles.emptyMessage}>
        Nie znaleziono miast spełniających kryteria wyszukiwania.
      </p>
    );
  }

  return (
    <ul className={styles.list}>
      {cities.map((city) => (
        <li key={city.id}>
          <CityCard
            city={city}
            isFavorite={favoriteCityIds.includes(city.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  );
}
