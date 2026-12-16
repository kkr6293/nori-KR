import type { Metadata } from 'next';
import { Suspense } from 'react';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@/styles/global.css';
import { HeaderWithViewer } from '@/components/HeaderWithViewer';

export const metadata: Metadata = {
  title: { default: 'Nori', template: '%s | Nori' },
  description:
    'Discover festivals, events and places to visit in Korea, in English.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>
        {/* usePathname과 로그인 쿠키는 요청 시점 정보를 쓰므로 Suspense로 감싼다. */}
        <Suspense fallback={null}>
          <HeaderWithViewer />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
