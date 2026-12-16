'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AccountMenu, type AccountMe } from './AccountMenu';
import { HeartIcon, SearchIcon } from './icons';
import * as styles from './Header.css';

// 상단 카테고리(영문). 화면이 있는 것은 축제(행사)·여행(여행지)뿐이다.
// 나머지는 1차 범위가 확정되지 않아(CLAUDE.md 범위 규칙) 탭 자리만 두고 비활성으로 보여 준다.
const TABS: {
  label: string;
  href?: string;
  match?: (pathname: string) => boolean;
}[] = [
  {
    label: 'Festivals',
    href: '/',
    match: (p) => p === '/' || p.startsWith('/events'),
  },
  { label: 'Travel', href: '/places', match: (p) => p.startsWith('/places') },
  { label: 'Community' },
  { label: 'Directions' },
  { label: 'Collection' },
];

// 첫 화면에서 배너(화면 높이)를 거의 벗어나면 투명 헤더가 흰 헤더로 바뀐다.
const HEADER_HEIGHT = 64;

export function Header({ me }: { me: AccountMe | null }) {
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
  // 전용 로그인 화면은 헤더 없이 전체 화면으로 보여 준다.
  if (pathname === '/login') return null;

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
        <nav className={styles.nav} aria-label="Main categories">
          {TABS.map((tab) =>
            tab.href ? (
              <Link
                key={tab.label}
                href={tab.href}
                className={styles.tab}
                aria-current={tab.match?.(pathname) ? 'page' : undefined}
              >
                {tab.label}
              </Link>
            ) : (
              <span
                key={tab.label}
                className={styles.tab}
                aria-disabled="true"
                title="Coming soon"
              >
                {tab.label}
              </span>
            ),
          )}
        </nav>
        <div className={styles.actions}>
          <Link
            href={searchHref}
            className={styles.iconButton}
            aria-label="Search"
          >
            <SearchIcon />
          </Link>
          {/* 찜하기는 1차 범위가 확정되지 않아 자리만 두었다. */}
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Favorites (coming soon)"
            title="Coming soon"
            disabled
          >
            <HeartIcon />
          </button>
          <AccountMenu me={me} />
        </div>
      </div>
    </header>
  );
}
