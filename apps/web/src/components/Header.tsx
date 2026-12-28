'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useT } from '@/lib/i18n/client';
import { AccountMenu, type AccountMe } from './AccountMenu';
import { LangSwitch } from './LangSwitch';
import { CloseIcon, MenuIcon } from './icons';
import * as styles from './Header.css';

// 상단 카테고리. href가 없는 항목은 "준비 중"으로 비활성 표시한다(지금은 모두 화면이 있다).
const TABS: {
  label: string;
  href?: string;
  match?: (pathname: string) => boolean;
}[] = [
  {
    label: '축제',
    href: '/events',
    match: (p) => p.startsWith('/events'),
  },
  { label: '여행', href: '/places', match: (p) => p.startsWith('/places') },
  { label: '맛집', href: '/food', match: (p) => p.startsWith('/food') },
  {
    label: '여행 가이드',
    href: '/guide',
    match: (p) => p.startsWith('/guide'),
  },
];

// 메인(/)에서 배너(화면 높이)를 거의 벗어나면 투명 헤더가 흰 헤더로 바뀐다.
const HEADER_HEIGHT = 64;

export function Header({ me }: { me: AccountMe | null }) {
  const t = useT();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () =>
      setScrolled(window.scrollY > window.innerHeight - HEADER_HEIGHT);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  // 모바일의 햄버거 메뉴(카테고리 목록)
  const [menuOpen, setMenuOpen] = useState(false);

  // 바깥을 누르거나 Esc를 누르면 닫는다.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // 전용 로그인 화면은 헤더 없이 전체 화면으로 보여 준다.
  if (pathname === '/login') return null;

  // 메인(/)만 배너 위에 겹치는 투명 헤더다.
  const isHome = pathname === '/';
  const transparent = isHome && !scrolled;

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
        <nav className={styles.nav} aria-label={t('주요 카테고리')}>
          {TABS.map((tab) =>
            tab.href ? (
              <Link
                key={tab.label}
                href={tab.href}
                className={styles.tab}
                aria-current={tab.match?.(pathname) ? 'page' : undefined}
              >
                {t(tab.label)}
              </Link>
            ) : (
              <span
                key={tab.label}
                className={styles.tab}
                aria-disabled="true"
                title={t('준비 중')}
              >
                {t(tab.label)}
              </span>
            ),
          )}
        </nav>
        <div className={styles.actions}>
          <AccountMenu me={me} />
          <LangSwitch />
          <button
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t('메뉴 닫기') : t('메뉴 열기')}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <>
          <div
            className={styles.menuBackdrop}
            onClick={() => setMenuOpen(false)}
            aria-hidden
          />
          <nav
            id="mobile-menu"
            className={styles.menuPanel}
            aria-label={t('카테고리')}
          >
            {TABS.map((tab) =>
              tab.href ? (
                <Link
                  key={tab.label}
                  href={tab.href}
                  className={styles.menuItem}
                  aria-current={tab.match?.(pathname) ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(tab.label)}
                </Link>
              ) : (
                <span
                  key={tab.label}
                  className={styles.menuItem}
                  aria-disabled="true"
                >
                  {t(tab.label)}
                  <span className={styles.menuSoon}>{t('준비 중')}</span>
                </span>
              ),
            )}
          </nav>
        </>
      )}
    </header>
  );
}
