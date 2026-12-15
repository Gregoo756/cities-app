import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <h1>Odkryj miasta warte odwiedzenia</h1>
      <p>
        Cities App to mały przewodnik po miastach z różnych kontynentów. Dla
        każdego miasta znajdziesz państwo, kontynent, orientacyjny dzienny koszt
        pobytu jednej osoby oraz krótki opis atrakcji.
      </p>
      <p>
        <Link href="/cities">Przejdź do listy miast</Link>
      </p>
    </>
  );
}
