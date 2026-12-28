import Link from 'next/link';
import { getT } from '@/lib/i18n/server';
import * as styles from './not-found.css';

export default async function NotFound() {
  const t = await getT();
  return (
    <main className={styles.wrap}>
      <h1 className={styles.title}>{t('페이지를 찾을 수 없습니다')}</h1>
      <p className={styles.text}>
        {t('찾으시는 페이지가 없거나 더 이상 제공되지 않습니다.')}
      </p>
      <Link href="/" className={styles.link}>
        {t('행사 목록으로')}
      </Link>
    </main>
  );
}
