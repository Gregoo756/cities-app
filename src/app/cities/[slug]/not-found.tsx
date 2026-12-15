import Link from "next/link";

export default function CityNotFound() {
  return (
    <>
      <h1>Nie znaleziono miasta</h1>
      <p>Miasto, którego szukasz, nie istnieje na naszej liście.</p>
      <p>
        <Link href="/cities">Wróć do listy miast</Link>
      </p>
    </>
  );
}
