// 로그인 뒤에 돌아갈 주소. 같은 사이트의 경로만 허용한다(열린 리다이렉트 방지).
export function safeReturnTo(value: string | null | undefined): string {
  if (!value || !value.startsWith('/')) return '/';
  // `//host`, `/\host`, 줄바꿈 등은 다른 사이트로 보내는 데 쓰일 수 있다.
  if (
    value.startsWith('//') ||
    value.includes('\\') ||
    /[\r\n\0]/.test(value)
  ) {
    return '/';
  }
  return value;
}

// 로그인 화면 주소. 결과(failed, unavailable)를 붙이고, 로그인 뒤 돌아갈 주소는 그대로 넘긴다.
export function loginPageUrl(returnTo: string, status?: string): string {
  const params = new URLSearchParams({ returnTo: safeReturnTo(returnTo) });
  if (status) params.set('login', status);
  return `/login?${params.toString()}`;
}
