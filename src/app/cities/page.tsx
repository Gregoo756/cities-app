import CityList from "@/components/CityList";
import { cities } from "@/lib/cities";

export default function CitiesPage() {
  return (
    <>
      <h1>Miasta warte odwiedzenia</h1>

      <section aria-labelledby="city-list-heading">
        <h2 id="city-list-heading">Lista miast</h2>
        <CityList cities={cities} />
      </section>
    </>
  );
}
