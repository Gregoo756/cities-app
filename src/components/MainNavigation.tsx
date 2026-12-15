import Link from "next/link";
import styles from "./MainNavigation.module.css";

export default function MainNavigation() {
  return (
    <nav aria-label="Główna nawigacja">
      <ul className={styles.list}>
        <li>
          <Link href="/" className={styles.link}>
            Strona główna
          </Link>
        </li>
        <li>
          <Link href="/cities" className={styles.link}>
            Miasta
          </Link>
        </li>
      </ul>
    </nav>
  );
}
