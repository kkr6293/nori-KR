'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { logout } from '@/features/auth/actions';
import { useFavorites } from '@/features/contents/favorites';
import { useT } from '@/lib/i18n/client';
import * as styles from './MyPage.css';

// 왼쪽 열의 메뉴: 저장한 곳·내 댓글 개수(눌러서 해당 칸으로 이동)와 로그아웃.
export function SidebarMenu({
  commentCount,
  stampCount,
  tab,
}: {
  commentCount: number;
  stampCount: number;
  tab: 'activity' | 'schedule' | 'stamps';
}) {
  const t = useT();
  const saved = useFavorites().length;
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <>
      <nav className={styles.sideCard} aria-label={t('마이페이지 메뉴')}>
        <Link
          href="/mypage"
          scroll={false}
          className={styles.sideRow}
          aria-current={tab === 'activity' ? 'page' : undefined}
        >
          <span>{t('내 활동')}</span>
        </Link>
        <Link
          href="/mypage?tab=schedule"
          scroll={false}
          className={styles.sideRow}
          aria-current={tab === 'schedule' ? 'page' : undefined}
        >
          <span>{t('내 일정')}</span>
        </Link>
        <Link
          href="/mypage?tab=stamps"
          scroll={false}
          className={styles.sideRow}
          aria-current={tab === 'stamps' ? 'page' : undefined}
        >
          <span>{t('내 도장')}</span>
          <strong>{stampCount}</strong>
        </Link>
        <Link href="/mypage#saved" className={styles.sideRow}>
          <span>{t('저장한 곳')}</span>
          <strong>{saved}</strong>
        </Link>
        <Link href="/mypage#comments" className={styles.sideRow}>
          <span>{t('내 댓글')}</span>
          <strong>{commentCount}</strong>
        </Link>
      </nav>
      <div className={styles.sideCard}>
        <button
          type="button"
          className={styles.sideRow}
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              await logout();
              router.replace('/');
            })
          }
        >
          {t('로그아웃')}
        </button>
      </div>
    </>
  );
}
