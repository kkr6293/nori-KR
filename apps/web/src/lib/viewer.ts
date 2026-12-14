// 임시 구현: Google 로그인이 아직 없어서, 개발 환경에서만 환경변수로 "현재 회원"을 지정한다.
// (apps/web/.env.local 에 DEV_COMMENT_USER_ID=<회원 ID>) 운영에서는 항상 비로그인이다.
// 로그인·세션을 만들면 이 파일을 세션 기반으로 교체한다.
export function viewerHeaders(): Record<string, string> {
  if (process.env.NODE_ENV === 'production') return {};
  const id = process.env.DEV_COMMENT_USER_ID;
  return id && /^\d{1,9}$/.test(id) ? { 'x-dev-user-id': id } : {};
}

export const hasViewer = () => 'x-dev-user-id' in viewerHeaders();
