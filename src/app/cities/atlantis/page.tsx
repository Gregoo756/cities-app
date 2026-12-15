import Link from "next/link";

// Easter egg: a static route has priority over the dynamic [slug] route
export default function AtlantisPage() {
  return (
    <>
      <p>
        <Link href="/cities">← Wróć do listy miast</Link>
      </p>

      <article>
        <h1>Atlantis</h1>
        <p>Dzienny koszt pobytu: ∞ zł (miasto chwilowo pod wodą)</p>

        <figure>
          <blockquote lang="grc">
            <p>
              ὑστέρῳ δὲ χρόνῳ σεισμῶν ἐξαισίων καὶ κατακλυσμῶν γενομένων, μιᾶς
              ἡμέρας καὶ νυκτὸς χαλεπῆς ἐπελθούσης, τό τε παρ᾽ ὑμῖν μάχιμον πᾶν
              ἁθρόον ἔδυ κατὰ γῆς, ἥ τε Ἀτλαντὶς νῆσος ὡσαύτως κατὰ τῆς θαλάττης
              δῦσα ἠφανίσθη.
            </p>
          </blockquote>
          <figcaption>Platon, „Timajos” 25c–d (ok. 360 p.n.e.)</figcaption>
        </figure>

        <p>
          „Później jednak nastąpiły straszliwe trzęsienia ziemi i potopy. W ciągu
          jednego ciężkiego dnia i jednej nocy całe wasze wojsko zapadło się pod
          ziemię, a wyspa Atlantyda w ten sam sposób zanurzyła się w morzu i
          zniknęła.”
        </p>
      </article>
    </>
  );
}
