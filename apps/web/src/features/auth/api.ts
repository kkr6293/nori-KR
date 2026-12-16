import { cache } from 'react';
import { graphqlClient } from '@/lib/graphql';
import { viewerHeaders } from '@/lib/viewer';
import {
  DeleteAccountDocument,
  LoginWithGoogleDocument,
  MeDocument,
} from './queries';

// 지금 로그인한 회원(없거나 토큰이 무효면 null). 한 요청 안에서는 한 번만 묻는다.
// 비로그인 방문자는 API를 부르지 않는다.
export const fetchMe = cache(async () => {
  const headers = await viewerHeaders();
  if (Object.keys(headers).length === 0) return null;
  try {
    const data = await graphqlClient.request(MeDocument, undefined, headers);
    return data.me ?? null;
  } catch {
    return null;
  }
});

export async function loginWithGoogle(code: string, redirectUri: string) {
  const data = await graphqlClient.request(LoginWithGoogleDocument, {
    code,
    redirectUri,
  });
  return data.loginWithGoogle.token;
}

export async function deleteAccount() {
  await graphqlClient.request(
    DeleteAccountDocument,
    undefined,
    await viewerHeaders(),
  );
}
