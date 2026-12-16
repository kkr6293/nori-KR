import { NextResponse, type NextRequest } from 'next/server';
import { OAUTH_COOKIE, OAUTH_COOKIE_PATH } from '@/lib/auth-cookie';
import { safeReturnTo, withLoginStatus } from '@/lib/return-to';

// Google 로그인 시작: state를 쿠키에 두고 Google 동의 화면으로 보낸다.
export function GET(request: NextRequest) {
  const origin = process.env.APP_ORIGIN ?? request.nextUrl.origin;
  const returnTo = safeReturnTo(request.nextUrl.searchParams.get('returnTo'));

  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return NextResponse.redirect(
      new URL(withLoginStatus(returnTo, 'unavailable'), origin),
    );
  }

  const state = crypto.randomUUID();
  const authorize = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authorize.search = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${origin}/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  }).toString();

  const response = NextResponse.redirect(authorize);
  response.cookies.set(OAUTH_COOKIE, JSON.stringify({ state, returnTo }), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: OAUTH_COOKIE_PATH,
    maxAge: 600,
  });
  return response;
}
