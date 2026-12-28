import type { Metadata } from 'next';
import { Suspense, type ReactNode } from 'react';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@/styles/global.css';
import { HeaderWithViewer } from '@/components/HeaderWithViewer';
import { Footer } from '@/components/Footer';
import { ChatBot } from '@/features/chat/ChatBot';
import { LangProvider } from '@/lib/i18n/client';
import { getLang } from '@/lib/i18n/server';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    locale: 'ko_KR',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
};

async function WithLang({ children }: { children: ReactNode }) {
  return <LangProvider lang={await getLang()}>{children}</LangProvider>;
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body>
        {/* 고른 언어(쿠키)는 요청 시점 값이라 화면 전체를 Suspense 안에 둔다. */}
        <Suspense fallback={null}>
          <WithLang>
            {/* usePathname과 로그인 쿠키는 요청 시점 정보를 쓰므로 Suspense로 감싼다. */}
            <Suspense fallback={null}>
              <HeaderWithViewer />
            </Suspense>
            {children}
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
            <Suspense fallback={null}>
              <ChatBot />
            </Suspense>
          </WithLang>
        </Suspense>
      </body>
    </html>
  );
}
