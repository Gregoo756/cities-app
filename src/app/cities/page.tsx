import CityExplorer from "@/components/CityExplorer";
import { cities, getContinents } from "@/lib/cities";

export default function CitiesPage() {
  return (
    <>
      <h1>Miasta warte odwiedzenia</h1>
      <CityExplorer cities={cities} continents={getContinents(cities)} />
    </>
  );
}
