'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import type { ReactNode } from 'react';

// 로그인 뒤 지금 보던 화면으로 돌아오기 위한 주소(login 결과 표시는 뺀다).
function useReturnTo() {
  const pathname = usePathname();
  const params = new URLSearchParams(useSearchParams().toString());
  params.delete('login');
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

// Google 로그인 시작 링크. 외부 이동(리다이렉트)이라 <Link>가 아닌 <a>를 쓴다.
export function LoginLink({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const returnTo = useReturnTo();
  return (
    // oxlint-disable-next-line nextjs/no-html-link-for-pages -- 로그인 경로는 서버 리다이렉트라 <Link>를 쓰지 않는다.
    <a
      className={className}
      href={`/auth/google?returnTo=${encodeURIComponent(returnTo)}`}
    >
      {children}
    </a>
  );
}

// 로그인 버튼 근처에 두는 공개 정보 안내(AUTH-04)
export const PUBLIC_PROFILE_NOTICE =
  'Your Google name and profile photo will be shown with your comments.';
