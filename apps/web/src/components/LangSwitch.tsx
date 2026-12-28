'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { useT } from '@/lib/i18n/client';
import { LANG_COOKIE } from '@/lib/i18n/core';
import * as styles from './Header.css';

const ONE_YEAR = 60 * 60 * 24 * 365;

// 헤더의 "KR / EN". 누르면 다른 언어로 바꾸고 쿠키에 기억한 뒤 화면을 다시 받아 온다.
export function LangSwitch() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const { lang } = useT();

  const change = () => {
    document.cookie = `${LANG_COOKIE}=${lang === 'ko' ? 'en' : 'ko'}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
    startTransition(() => router.refresh());
  };

  return (
    <button
      type="button"
      className={styles.lang}
      onClick={change}
      disabled={pending}
      aria-label={lang === 'ko' ? 'Switch to English' : '한국어로 보기'}
    >
      <span className={lang === 'ko' ? styles.langOn : styles.langOff}>KR</span>
      <span className={styles.langOff}>/</span>
      <span className={lang === 'en' ? styles.langOn : styles.langOff}>EN</span>
    </button>
  );
}
