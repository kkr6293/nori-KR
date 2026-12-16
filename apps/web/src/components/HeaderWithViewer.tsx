import { fetchMe } from '@/features/auth/api';
import { Header } from './Header';

// 현재 회원은 요청 시점 값이라 이 서버 컴포넌트가 읽어서 헤더(클라이언트)에 넘긴다.
export async function HeaderWithViewer() {
  const me = await fetchMe();
  return (
    <Header
      me={
        me
          ? { displayName: me.displayName, pictureUrl: me.pictureUrl ?? null }
          : null
      }
    />
  );
}
