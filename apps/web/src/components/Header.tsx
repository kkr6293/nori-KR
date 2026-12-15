'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { HeartIcon, SearchIcon, UserIcon } from './icons';
import * as styles from './Header.css';

// 상단 카테고리(한글). 화면이 있는 것은 축제(행사)·여행(여행지)뿐이다.
// 나머지는 1차 범위가 확정되지 않아(CLAUDE.md 범위 규칙) 탭 자리만 두고 비활성으로 보여 준다.
const TABS: {
  label: string;
  href?: string;
  match?: (pathname: string) => boolean;
}[] = [
  {
    label: '축제',
    href: '/',
    match: (p) => p === '/' || p.startsWith('/events'),
  },
  { label: '여행', href: '/places', match: (p) => p.startsWith('/places') },
  { label: '커뮤니티' },
  { label: '길찾기' },
  { label: '도장깨기' },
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
        <nav className={styles.nav} aria-label="주요 카테고리">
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
                title="준비 중"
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
