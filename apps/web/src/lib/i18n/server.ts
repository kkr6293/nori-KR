import { cookies } from 'next/headers';
import { createT, LANG_COOKIE, toLang } from './core';

// 서버 컴포넌트·서버 액션용. 요청 시점 값(쿠키)을 읽으므로 <Suspense> 안쪽에서만 호출한다
// (layout.tsx가 화면 전체를 감싸 둔다).
export const getLang = async () =>
  toLang((await cookies()).get(LANG_COOKIE)?.value);

export const getT = async () => createT(await getLang());
