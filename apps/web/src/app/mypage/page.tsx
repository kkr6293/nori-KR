import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MyPage } from '@/features/mypage/MyPage';
import * as styles from '@/features/mypage/MyPage.css';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t('마이페이지'),
    robots: { index: false },
  };
}

export default async function Page({ searchParams }: PageProps<'/mypage'>) {
  const t = await getT();
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{t('나의 놀이')}</h1>
        {/* 로그인 쿠키는 요청 시점 값이라 Suspense 안에서 읽는다. */}
        <Suspense
          fallback={<p className={styles.empty}>{t('불러오는 중…')}</p>}
        >
          <MyPage searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
