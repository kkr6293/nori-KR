import Link from 'next/link';
import { redirect } from 'next/navigation';
import { safeReturnTo } from '@/lib/return-to';
import { fetchMe } from './api';
import { GoogleIcon } from './GoogleIcon';
import { PUBLIC_PROFILE_NOTICE } from './public-notice';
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
  const params = await searchParams;
  const returnTo = safeReturnTo(first(params.returnTo));
  const result = first(params.login);

  // 이미 로그인한 사람은 원래 화면으로 보낸다.
  if (await fetchMe()) redirect(returnTo);

  return (
    <main className={styles.page}>
      <div className={styles.photo}>
        {/* oxlint-disable-next-line nextjs/no-img-element -- 배너와 같은 사진을 쓰며 next/image는 쓰지 않는다. */}
        <img className={styles.photoImg} src="/images/hero-2.jpg" alt="" />
        <div className={styles.photoShade} />
        <p className={styles.photoCaption}>
          Festivals, events and places to visit in Korea.
        </p>
      </div>

      <div className={styles.side}>
        <Link href="/" className={styles.logo}>
          Nori
        </Link>
        <div className={styles.box}>
          <h1 className={styles.title}>Welcome to Nori</h1>
          <p className={styles.subtitle}>
            Log in to share tips and questions on places and events.
          </p>

          {result === 'failed' && (
            <p className={styles.error} role="alert">
              Login failed. Please try again.
            </p>
          )}
          {result === 'unavailable' && (
            <p className={styles.error} role="alert">
              Login is not available right now.
            </p>
          )}

          {/* oxlint-disable-next-line nextjs/no-html-link-for-pages -- 로그인 경로는 서버 리다이렉트라 <Link>를 쓰지 않는다. */}
          <a
            className={styles.googleButton}
            href={`/auth/google?returnTo=${encodeURIComponent(returnTo)}`}
          >
            <GoogleIcon />
            Continue with Google
          </a>
          <p className={styles.notice}>{PUBLIC_PROFILE_NOTICE}</p>
          <Link href={returnTo} className={styles.back}>
            Continue without logging in
          </Link>
        </div>
      </div>
    </main>
  );
}
