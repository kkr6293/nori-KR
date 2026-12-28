'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useT } from '@/lib/i18n/client';
import * as styles from './not-found.css';

// 화면을 그리다 예상하지 못한 오류가 나면 보이는 화면. 일시적인 오류일 수 있어서 다시 시도할 수 있다.
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useT();
  useEffect(() => {
    // 서버 오류의 자세한 내용은 사용자에게 보이지 않고 digest로 서버 로그와 맞춰 본다.
    console.error(error);
  }, [error]);

  return (
    <main className={styles.wrap}>
      <h1 className={styles.title}>{t('문제가 발생했습니다')}</h1>
      <p className={styles.text}>
        {t('페이지를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')}
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.link} onClick={() => retry()}>
          {t('다시 시도')}
        </button>
        <Link href="/events" className={styles.secondary}>
          {t('행사 목록으로')}
        </Link>
      </div>
    </main>
  );
}
