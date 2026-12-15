import styles from "./CityFilters.module.css";

type CityFiltersProps = {
  searchQuery: string;
  onSearchQueryChange: (searchQuery: string) => void;
};

export default function CityFilters({
  searchQuery,
  onSearchQueryChange,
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
    </form>
  );
}
