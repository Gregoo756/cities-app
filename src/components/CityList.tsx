import type { City } from "@/types/city";
import CityCard from "./CityCard";
import styles from "./CityList.module.css";

type CityListProps = {
  cities: City[];
};

export default function CityList({ cities }: CityListProps) {
  return (
    <ul className={styles.list}>
      {cities.map((city) => (
        <li key={city.id}>
          <CityCard city={city} />
        </li>
      ))}
    </ul>
  );
}
