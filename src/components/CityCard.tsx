import Link from "next/link";
import type { City } from "@/types/city";
import CityFacts from "./CityFacts";
import styles from "./CityCard.module.css";

type CityCardProps = {
  city: City;
};

export default function CityCard({ city }: CityCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>
        <Link href={`/cities/${city.slug}`} className={styles.titleLink}>
          {city.name}
        </Link>
      </h3>

      <CityFacts city={city} />
    </article>
  );
}
