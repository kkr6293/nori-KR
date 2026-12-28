'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useT } from '@/lib/i18n/client';
import * as styles from './Footer.css';

// 모든 화면 아래에 붙는 푸터. 화면 전체가 사진인 로그인 화면에서는 숨긴다.
// 위쪽에 링크 줄, 선으로 구분한 아래쪽에 브랜드·안내 문구·저작권을 둔다(배경색 없음).
export function Footer() {
  const t = useT();
  const pathname = usePathname();
  if (pathname === '/login') return null;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <nav className={styles.links} aria-label={t('푸터 메뉴')}>
          <Link href="/events" className={styles.link}>
            {t('축제')}
          </Link>
          <Link href="/places" className={styles.link}>
            {t('여행')}
          </Link>
          <Link href="/food" className={styles.link}>
            {t('맛집')}
          </Link>
          <Link href="/guide" className={styles.link}>
            {t('여행 가이드')}
          </Link>
          <Link href="/privacy" className={styles.link}>
            {t('개인정보처리방침')}
          </Link>
        </nav>
        <div className={styles.bottom}>
          <div>
            <p className={styles.brand}>Nori</p>
            <p className={styles.text}>
              {t(
                '한국의 축제, 행사, 여행지를 소개합니다. 정보는 한국관광공사(TourAPI)에서 제공하며 최신 내용과 다를 수 있으니, 방문 전에 주최 측이나 해당 장소에 확인해 주세요.',
              )}
            </p>
          </div>
          <p className={styles.copyright}>
            {t('© 2026 Nori. 모든 권리 보유.')}
          </p>
        </div>
      </div>
    </footer>
  );
}
