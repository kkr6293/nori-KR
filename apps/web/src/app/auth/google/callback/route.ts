import { NextResponse, type NextRequest } from 'next/server';
import {
  DEV_LOGOUT_COOKIE,
  OAUTH_COOKIE,
  OAUTH_COOKIE_PATH,
  TOKEN_COOKIE,
  tokenCookieOptions,
} from '@/lib/auth-cookie';
import { loginPageUrl, safeReturnTo } from '@/lib/return-to';
import { loginWithGoogle } from '@/features/auth/api';

function readOauthCookie(
  raw: string | undefined,
): { state: string; returnTo: string } | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== 'object' || value === null) return null;
    const { state, returnTo } = value as Record<string, unknown>;
    if (typeof state !== 'string' || typeof returnTo !== 'string') return null;
    return { state, returnTo: safeReturnTo(returnTo) };
  } catch {
    return null;
  }
}

// Google이 돌려보낸 곳. state를 확인하고, API에서 코드를 토큰으로 바꿔 쿠키에 저장한 뒤 원래 화면으로 돌려보낸다.
export async function GET(request: NextRequest) {
  const origin = process.env.APP_ORIGIN ?? request.nextUrl.origin;
  const params = request.nextUrl.searchParams;
  const stored = readOauthCookie(request.cookies.get(OAUTH_COOKIE)?.value);
  const returnTo = stored?.returnTo ?? '/';

  const done = (path: string) => {
    const response = NextResponse.redirect(new URL(path, origin));
    response.cookies.set(OAUTH_COOKIE, '', {
      path: OAUTH_COOKIE_PATH,
      maxAge: 0,
    });
    return response;
  };

  // 사용자가 동의 화면에서 취소한 경우는 오류 표시 없이 돌려보낸다.
  if (params.get('error')) return done(returnTo);

  const code = params.get('code');
  if (!stored || !code || params.get('state') !== stored.state) {
    return done(loginPageUrl(returnTo, 'failed'));
  }

  let token: string;
  try {
    token = await loginWithGoogle(code, `${origin}/auth/google/callback`);
  } catch {
    return done(loginPageUrl(returnTo, 'failed'));
  }

  const response = done(returnTo);
  response.cookies.set(TOKEN_COOKIE, token, tokenCookieOptions);
  response.cookies.delete(DEV_LOGOUT_COOKIE);
  return response;
}
