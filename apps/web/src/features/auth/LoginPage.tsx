import Link from 'next/link';
import { redirect } from 'next/navigation';
import { safeReturnTo } from '@/lib/return-to';
import { getT } from '@/lib/i18n/server';
import { fetchMe } from './api';
import { GoogleIcon } from './GoogleIcon';
import * as styles from './LoginPage.css';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

// 전용 로그인 화면. 왼쪽 사진, 오른쪽 Google 로그인(이메일 가입은 없다).
// 요청 시점 값(searchParams, 쿠키)을 읽으므로 <Suspense> 안쪽에서 렌더한다.
export async function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const t = await getT();
  const params = await searchParams;
  const returnTo = safeReturnTo(first(params.returnTo));
  const result = first(params.login);

  // 이미 로그인한 사람은 원래 화면으로 보낸다.
  if (await fetchMe()) redirect(returnTo);

  return (
    <main className={styles.page}>
      {/* oxlint-disable-next-line nextjs/no-img-element -- 배너와 같은 사진을 쓰며 next/image는 쓰지 않는다. */}
      <img className={styles.photoImg} src="/images/hero-3.jpg" alt="" />
      <div className={styles.photoShade} />
      <Link href="/" className={styles.logo}>
        Nori
      </Link>
      <p className={styles.photoCaption}>
        {t('한국의 축제, 행사, 여행지를 소개합니다.')}
      </p>

      <div className={styles.box}>
        <h1 className={styles.title}>{t('놀이에 오신 것을 환영합니다')}</h1>
        <p className={styles.subtitle}>
          <span className={styles.subtitleLine}>
            {t('로그인하고 장소와 행사에 대한')}
          </span>
          <span className={styles.subtitleLine}>
            {t('팁과 질문을 나눠 보세요.')}
          </span>
        </p>

        {result === 'failed' && (
          <p className={styles.error} role="alert">
            {t('로그인에 실패했습니다. 다시 시도해 주세요.')}
          </p>
        )}
        {result === 'unavailable' && (
          <p className={styles.error} role="alert">
            {t('지금은 로그인할 수 없습니다.')}
          </p>
        )}

        {/* oxlint-disable-next-line nextjs/no-html-link-for-pages -- 로그인 경로는 서버 리다이렉트라 <Link>를 쓰지 않는다. */}
        <a
          className={styles.googleButton}
          href={`/auth/google?returnTo=${encodeURIComponent(returnTo)}`}
        >
          <GoogleIcon />
          {t('Google로 계속하기')}
        </a>
        {/* 마이페이지는 로그인해야 해서, 거기서 온 경우 둘러보기는 메인으로 보낸다. */}
        <Link
          href={returnTo.startsWith('/mypage') ? '/' : returnTo}
          className={styles.back}
        >
          {t('로그인 없이 둘러보기')}
        </Link>
      </div>
    </main>
  );
}
