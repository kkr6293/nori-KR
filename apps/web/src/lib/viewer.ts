import { cookies } from 'next/headers';
import { DEV_LOGOUT_COOKIE, TOKEN_COOKIE } from './auth-cookie';

// API 요청에 붙일 "현재 회원" 헤더. 요청 시점 값(쿠키)을 읽으므로 <Suspense> 안쪽에서만 호출한다.
//
// 1) 로그인 쿠키의 토큰이 있으면 Authorization으로 보낸다. 유효성은 API가 판단한다.
// 2) 개발 전용: Google 로그인이 설정되지 않은(GOOGLE_CLIENT_ID 없음) 개발 환경에서만
//    환경변수 DEV_COMMENT_USER_ID로 "현재 회원"을 지정할 수 있다. 운영에서는 무시된다.
export async function viewerHeaders(): Promise<Record<string, string>> {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_COOKIE)?.value;
  if (token) return { authorization: `Bearer ${token}` };

  if (process.env.NODE_ENV === 'production') return {};
  if (process.env.GOOGLE_CLIENT_ID) return {};
  // 임시 회원으로 로그인된 상태에서 Log out을 눌렀다면 비로그인으로 둔다.
  if (cookieStore.has(DEV_LOGOUT_COOKIE)) return {};
  const id = process.env.DEV_COMMENT_USER_ID;
  return id && /^\d{1,9}$/.test(id) ? { 'x-dev-user-id': id } : {};
}
