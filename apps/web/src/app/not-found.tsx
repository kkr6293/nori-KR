import Link from 'next/link';
import * as styles from './not-found.css';

export default function NotFound() {
  return (
    <main className={styles.wrap}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>
        The page you are looking for does not exist or is no longer available.
      </p>
      <Link href="/" className={styles.link}>
        Go to events
      </Link>
    </main>
  );
}
