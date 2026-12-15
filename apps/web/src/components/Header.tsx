'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { HeartIcon, SearchIcon, UserIcon } from './icons';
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

// 첫 화면에서 배너(화면 높이)를 거의 벗어나면 투명 헤더가 흰 헤더로 바뀐다.
const HEADER_HEIGHT = 64;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () =>
      setScrolled(window.scrollY > window.innerHeight - HEADER_HEIGHT);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // 첫 화면(행사 목록)만 배너 위에 겹치는 투명 헤더다.
  const isHome = pathname === '/';
  const transparent = isHome && !scrolled;
  const searchHref = pathname.startsWith('/places')
    ? '/places#search'
    : '/#search';

  return (
    <header
      className={[
        styles.header,
        isHome ? styles.fixedPosition : styles.stickyPosition,
        transparent ? styles.overlay : styles.solid,
      ].join(' ')}
    >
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
        <div className={styles.actions}>
          <Link
            href={searchHref}
            className={styles.iconButton}
            aria-label="Search"
          >
            <SearchIcon />
          </Link>
          {/* 찜하기와 마이페이지는 1차 범위가 확정되지 않아 자리만 두었다. */}
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Favorites (coming soon)"
            title="Coming soon"
            disabled
          >
            <HeartIcon />
          </button>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="My page (coming soon)"
            title="Coming soon"
            disabled
          >
            <UserIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
