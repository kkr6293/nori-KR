// 로그인 토큰 쿠키. 값은 API가 발급한 토큰이고, 브라우저 스크립트가 읽지 못하게 httpOnly로 둔다.
export const TOKEN_COOKIE = 'nori_token';
export const TOKEN_MAX_AGE_SECONDS = 30 * 24 * 60 * 60; // 30일

export const tokenCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: TOKEN_MAX_AGE_SECONDS,
};

// 개발 전용: 임시 회원(DEV_COMMENT_USER_ID)으로 로그인된 상태에서 Log out을 누르면 이 쿠키를 둔다.
// 브라우저를 닫으면(세션 쿠키) 다시 임시 회원으로 돌아간다. 운영에서는 쓰이지 않는다.
export const DEV_LOGOUT_COOKIE = 'nori_dev_logout';

// Google 로그인 중 잠깐만 쓰는 쿠키(CSRF 방지용 state와 돌아갈 주소)
export const OAUTH_COOKIE = 'nori_oauth';
export const OAUTH_COOKIE_PATH = '/auth/google';
