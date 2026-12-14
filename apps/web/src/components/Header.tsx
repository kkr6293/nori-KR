'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as styles from './Header.css';

const TABS = [
  {
    href: '/',
    label: 'Events',
    match: (p: string) => p === '/' || p.startsWith('/events'),
  },
  {
    href: '/places',
    label: 'Places',
    match: (p: string) => p.startsWith('/places'),
  },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          Nori
        </Link>
        <nav className={styles.nav} aria-label="Main">
          {TABS.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={styles.tab}
              aria-current={tab.match(pathname) ? 'page' : undefined}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
