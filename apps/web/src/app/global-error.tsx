'use client';

import { createT, LANG_COOKIE } from '@/lib/i18n/core';

// 공통 레이아웃(헤더·스타일)까지 그리지 못할 때의 마지막 화면. 스타일 파일을 쓰지 않고 최소한으로 만든다.
// 언어 정보(LangProvider)도 없을 수 있어 쿠키를 직접 읽는다.
export default function GlobalError({ retry }: { retry: () => void }) {
  const lang =
    typeof document !== 'undefined' &&
    document.cookie.includes(`${LANG_COOKIE}=en`)
      ? 'en'
      : 'ko';
  const t = createT(lang);
  return (
    <html lang={lang}>
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, sans-serif',
          display: 'grid',
          placeItems: 'center',
          minHeight: '100vh',
          textAlign: 'center',
          color: '#1a1d23',
        }}
      >
        <main style={{ padding: 24 }}>
          <h1 style={{ fontSize: 24 }}>{t('문제가 발생했습니다')}</h1>
          <p style={{ color: '#596273' }}>{t('잠시 후 다시 시도해 주세요.')}</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              minHeight: 48,
              padding: '0 24px',
              border: 0,
              borderRadius: 999,
              background: '#2b4c7e',
              color: '#fff',
              fontSize: 16,
              cursor: 'pointer',
            }}
          >
            {t('다시 시도')}
          </button>
        </main>
      </body>
    </html>
  );
}
