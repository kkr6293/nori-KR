import { UnauthorizedException } from '@nestjs/common';

export type GoogleProfile = {
  googleId: string;
  email: string;
  displayName: string;
  pictureUrl: string | null;
};

const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_ISSUERS = ['https://accounts.google.com', 'accounts.google.com'];

// Google이 돌려준 id_token에서 회원 정보를 꺼낸다.
// 코드 교환 응답으로 Google 서버에서 TLS로 직접 받은 토큰이므로 서명 검증은 생략하고(Google 문서 기준),
// 발급 대상(aud)·발급자(iss)·만료·이메일 확인 여부만 확인한다.
export function parseGoogleIdToken(
  idToken: string,
  clientId: string,
  now: number = Math.floor(Date.now() / 1000),
): GoogleProfile {
  const invalid = () =>
    new UnauthorizedException('Google 로그인에 실패했습니다.');
  const body = idToken.split('.')[1];
  if (!body) throw invalid();

  let claims: Record<string, unknown>;
  try {
    claims = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  } catch {
    throw invalid();
  }

  const { sub, email, name, picture, aud, iss, exp, email_verified } = claims;
  if (typeof sub !== 'string' || !sub) throw invalid();
  if (aud !== clientId) throw invalid();
  if (typeof iss !== 'string' || !GOOGLE_ISSUERS.includes(iss)) throw invalid();
  if (typeof exp !== 'number' || exp <= now) throw invalid();
  if (typeof email !== 'string' || !email) throw invalid();
  if (email_verified === false) throw invalid();

  const displayName =
    typeof name === 'string' && name.trim()
      ? name.trim()
      : (email.split('@')[0] ?? email);
  const pictureUrl =
    typeof picture === 'string' && picture.startsWith('https://')
      ? picture
      : null;
  return { googleId: sub, email, displayName, pictureUrl };
}

// 인가 코드를 Google 토큰으로 바꾼다. 클라이언트 비밀값은 서버에서만 쓴다.
export async function exchangeGoogleCode(
  code: string,
  redirectUri: string,
  credentials: { clientId: string; clientSecret: string },
): Promise<GoogleProfile> {
  let response: Response;
  try {
    response = await fetch(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: credentials.clientId,
        client_secret: credentials.clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new UnauthorizedException('Google 로그인에 실패했습니다.');
  }
  if (!response.ok) {
    throw new UnauthorizedException('Google 로그인에 실패했습니다.');
  }
  const data = (await response.json()) as { id_token?: unknown };
  if (typeof data.id_token !== 'string') {
    throw new UnauthorizedException('Google 로그인에 실패했습니다.');
  }
  return parseGoogleIdToken(data.id_token, credentials.clientId);
}
