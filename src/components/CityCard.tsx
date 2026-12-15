import Link from "next/link";
import type { City } from "@/types/city";
import CityFacts from "./CityFacts";
import styles from "./CityCard.module.css";

type CityCardProps = {
  city: City;
  isFavorite: boolean;
  onToggleFavorite: (cityId: number) => void;
};

export default function CityCard({
  city,
  isFavorite,
  onToggleFavorite,
}: CityCardProps) {
  const favoriteButtonClassName = isFavorite
    ? `${styles.favoriteButton} ${styles.favoriteButtonActive}`
    : styles.favoriteButton;

  return (
    <article className={styles.card}>
      <h3 className={styles.title}>
        <Link href={`/cities/${city.slug}`} className={styles.titleLink}>
          {city.name}
        </Link>
      </h3>

      <CityFacts city={city} />

      <button
        type="button"
        className={favoriteButtonClassName}
        onClick={() => onToggleFavorite(city.id)}
      >
        {isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
      </button>
    </article>
  );
}
