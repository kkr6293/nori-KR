import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoginPage } from '@/features/auth/LoginPage';

export const metadata: Metadata = {
  title: 'Log in',
  robots: { index: false },
};

export default function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={null}>
      <LoginPage searchParams={searchParams} />
    </Suspense>
  );
}
