'use server';

import { cookies } from 'next/headers';
import { TOKEN_COOKIE } from '@/lib/auth-cookie';
import { deleteAccount } from './api';

// 로그아웃: 쿠키를 지운다. Server Action이 끝나면 현재 화면이 다시 그려진다.
export async function logout() {
  (await cookies()).delete(TOKEN_COOKIE);
}

// 탈퇴: API가 계정·개인정보·본인 댓글을 삭제한 뒤 쿠키를 지운다.
export async function deleteMyAccount(): Promise<
  { ok: true } | { ok: false; error: string }
> {
  try {
    await deleteAccount();
  } catch {
    return {
      ok: false,
      error: 'Could not delete your account. Please try again.',
    };
  }
  (await cookies()).delete(TOKEN_COOKIE);
  return { ok: true };
}
