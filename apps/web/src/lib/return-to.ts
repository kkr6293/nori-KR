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

// 돌아갈 주소에 로그인 결과(login=failed 등)를 붙인다. 기존 쿼리와 # 위치는 보존한다.
export function withLoginStatus(path: string, status: string): string {
  const url = new URL(safeReturnTo(path), 'http://local');
  url.searchParams.set('login', status);
  return `${url.pathname}${url.search}${url.hash}`;
}
