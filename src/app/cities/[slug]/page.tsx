import Link from "next/link";
import { notFound } from "next/navigation";
import CityFacts from "@/components/CityFacts";
import { cities, getCityBySlug } from "@/lib/cities";
import styles from "./page.module.css";

// Tells Next.js which slugs exist, so it can build these pages at build time
export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export default async function CityDetailsPage({
  params,
}: PageProps<"/cities/[slug]">) {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (!city) {
    notFound();
  }

  return (
    <>
      <p>
        <Link href="/cities">← Wróć do listy miast</Link>
      </p>

      <article className={styles.details}>
        <h1>{city.name}</h1>
        <CityFacts city={city} />

        <h2>Opis i atrakcje</h2>
        <p>{city.description}</p>
      </article>
    </>
  );
}
