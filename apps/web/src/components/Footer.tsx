'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as styles from './Footer.css';

// 모든 화면 아래에 붙는 푸터. 화면 전체가 사진인 로그인 화면에서는 숨긴다.
export function Footer() {
  const pathname = usePathname();
  if (pathname === '/login') return null;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.brand}>Nori</p>
          <p className={styles.text}>
            Festivals, events and places to visit in Korea. Information is
            provided by the Korea Tourism Organization (TourAPI) and may differ
            from the latest details, so please check with the organizer or the
            venue before you go.
          </p>
        </div>
        <nav className={styles.links} aria-label="Footer">
          <Link href="/events" className={styles.link}>
            Festivals
          </Link>
          <Link href="/places" className={styles.link}>
            Travel
          </Link>
          <Link href="/privacy" className={styles.link}>
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
