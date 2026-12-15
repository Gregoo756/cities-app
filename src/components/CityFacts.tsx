import type { City } from "@/types/city";
import { formatPrice } from "@/lib/formatPrice";
import styles from "./CityFacts.module.css";

type CityFactsProps = {
  city: City;
};

export default function CityFacts({ city }: CityFactsProps) {
  return (
    <dl className={styles.facts}>
      <div className={styles.factRow}>
        <dt>Państwo</dt>
        <dd>{city.country}</dd>
      </div>
      <div className={styles.factRow}>
        <dt>Kontynent</dt>
        <dd>{city.continent}</dd>
      </div>
      <div className={styles.factRow}>
        <dt>Dzienny koszt pobytu</dt>
        <dd>{formatPrice(city.dailyCost)}</dd>
      </div>
    </dl>
  );
}
