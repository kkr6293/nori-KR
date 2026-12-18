'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import type { ReactNode } from 'react';

// 로그인 뒤 지금 보던 화면으로 돌아오기 위한 주소(login 결과 표시는 뺀다).
export function useReturnTo() {
  const pathname = usePathname();
  const params = new URLSearchParams(useSearchParams().toString());
  params.delete('login');
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

// 로그인 화면으로 가는 링크. 로그인 뒤에는 지금 보던 화면으로 돌아온다.
export function LoginLink({
  className,
  children,
  ...rest
}: {
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
}) {
  const returnTo = useReturnTo();
  return (
    <Link
      className={className}
      href={`/login?returnTo=${encodeURIComponent(returnTo)}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
