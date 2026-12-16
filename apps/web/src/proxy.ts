import { NextResponse, type NextRequest } from 'next/server';
import { TOKEN_COOKIE, tokenCookieOptions } from '@/lib/auth-cookie';
import { GRAPHQL_ENDPOINT } from '@/lib/graphql';

// "이용 시 30일 연장": 로그인 토큰이 하루 이상 지났으면 API에서 새 토큰을 받아 쿠키를 바꾼다.
// 토큰의 유효성은 API가 판단하므로 여기서는 발급 시각(iat)만 읽는다. 하루에 한 번만 API를 부른다.
const RENEW_AFTER_SECONDS = 24 * 60 * 60;

function issuedAt(token: string): number | null {
  try {
    const body = token.split('.')[1];
    if (!body) return null;
    const payload: unknown = JSON.parse(
      atob(body.replace(/-/g, '+').replace(/_/g, '/')),
    );
    const iat = (payload as { iat?: unknown }).iat;
    return typeof iat === 'number' ? iat : null;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  if (!token) return response;

  const iat = issuedAt(token);
  if (iat === null || Date.now() / 1000 - iat < RENEW_AFTER_SECONDS) {
    return response;
  }

  try {
    const result = await fetch(GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query: '{ me { renewedToken } }' }),
      signal: AbortSignal.timeout(3000),
    });
    const json = (await result.json()) as {
      data?: { me?: { renewedToken?: string | null } | null };
    };
    const renewed = json.data?.me?.renewedToken;
    if (renewed)
      response.cookies.set(TOKEN_COOKIE, renewed, tokenCookieOptions);
  } catch {
    // 갱신에 실패해도 화면은 그대로 보여 준다. 다음 방문 때 다시 시도한다.
  }
  return response;
}

// 화면 요청에만 적용한다(정적 파일·로그인 경로는 제외).
export const config = {
  matcher: ['/((?!_next/|auth/|.*\\..*).*)'],
};
