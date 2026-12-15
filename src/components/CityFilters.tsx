import type { SortOption } from "@/types/city";
import styles from "./CityFilters.module.css";

type CityFiltersProps = {
  searchQuery: string;
  sortOption: SortOption;
  onSearchQueryChange: (searchQuery: string) => void;
  onSortOptionChange: (sortOption: SortOption) => void;
};

export default function CityFilters({
  searchQuery,
  sortOption,
  onSearchQueryChange,
  onSortOptionChange,
}: CityFiltersProps) {
  return (
    <form
      role="search"
      className={styles.filters}
      onSubmit={(event) => event.preventDefault()}
    >
      <div className={styles.field}>
        <label htmlFor="city-search">Szukaj miasta</label>
        <input
          id="city-search"
          type="search"
          placeholder="np. Barcelona"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="city-sort">Sortuj</label>
        <select
          id="city-sort"
          value={sortOption}
          onChange={(event) =>
            onSortOptionChange(event.target.value as SortOption)
          }
        >
          <option value="default">Domyślnie</option>
          <option value="name-asc">Nazwa (A-Z)</option>
          <option value="cost-asc">Koszt: od najniższego</option>
          <option value="cost-desc">Koszt: od najwyższego</option>
        </select>
      </div>
    </form>
  );
}
