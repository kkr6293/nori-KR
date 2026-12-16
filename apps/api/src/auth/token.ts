import { createHmac, timingSafeEqual } from 'node:crypto';

// 로그인 유지용 토큰(HS256 서명). 새 라이브러리 없이 node:crypto로 만든다.
// 토큰에는 회원 ID와 발급·만료 시각만 넣고, 권한(역할)은 요청마다 DB에서 읽는다.
export const TOKEN_LIFETIME_SECONDS = 30 * 24 * 60 * 60; // 30일
// 마지막 발급 후 이만큼 지나면 이용 시 새 토큰으로 바꿔 30일을 다시 시작한다.
export const RENEW_AFTER_SECONDS = 24 * 60 * 60;

export type TokenPayload = { sub: number; iat: number; exp: number };

const HEADER = Buffer.from(
  JSON.stringify({ alg: 'HS256', typ: 'JWT' }),
).toString('base64url');

const nowSeconds = () => Math.floor(Date.now() / 1000);

function sign(data: string, secret: string): string {
  return createHmac('sha256', secret).update(data).digest('base64url');
}

export function signToken(
  userId: number,
  secret: string,
  now: number = nowSeconds(),
): string {
  const payload: TokenPayload = {
    sub: userId,
    iat: now,
    exp: now + TOKEN_LIFETIME_SECONDS,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const data = `${HEADER}.${body}`;
  return `${data}.${sign(data, secret)}`;
}

// 서명·만료·형식이 맞으면 내용을, 아니면 null을 돌려준다.
export function verifyToken(
  token: string,
  secret: string,
  now: number = nowSeconds(),
): TokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, signature] = parts as [string, string, string];
  // 헤더가 우리가 만든 것과 다르면(다른 알고리즘 등) 거절한다.
  if (header !== HEADER) return null;

  const expected = Buffer.from(sign(`${header}.${body}`, secret));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return null;
  }

  try {
    const payload: unknown = JSON.parse(
      Buffer.from(body, 'base64url').toString('utf8'),
    );
    if (typeof payload !== 'object' || payload === null) return null;
    const { sub, iat, exp } = payload as Record<string, unknown>;
    if (
      !Number.isInteger(sub) ||
      !Number.isInteger(iat) ||
      !Number.isInteger(exp)
    ) {
      return null;
    }
    if ((exp as number) <= now) return null;
    return { sub: sub as number, iat: iat as number, exp: exp as number };
  } catch {
    return null;
  }
}

export function shouldRenew(
  payload: TokenPayload,
  now: number = nowSeconds(),
): boolean {
  return now - payload.iat >= RENEW_AFTER_SECONDS;
}
