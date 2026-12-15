import type { City } from "@/types/city";
import { formatPrice } from "@/lib/formatPrice";
import styles from "./CityCard.module.css";

type CityCardProps = {
  city: City;
};

export default function CityCard({ city }: CityCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{city.name}</h3>

      <dl className={styles.details}>
        <div className={styles.detailRow}>
          <dt>Państwo</dt>
          <dd>{city.country}</dd>
        </div>
        <div className={styles.detailRow}>
          <dt>Kontynent</dt>
          <dd>{city.continent}</dd>
        </div>
        <div className={styles.detailRow}>
          <dt>Dzienny koszt pobytu</dt>
          <dd>{formatPrice(city.dailyCost)}</dd>
        </div>
      </dl>
    </article>
  );
}
