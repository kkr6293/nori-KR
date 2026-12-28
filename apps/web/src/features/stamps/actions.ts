'use server';

import { errorMessage } from '@/features/comments/api';
import { graphqlClient } from '@/lib/graphql';
import { viewerHeaders } from '@/lib/viewer';
import { CollectStampDocument } from './queries';

// Server Action은 누구나 호출할 수 있다. 로그인·거리·기간은 API가 최종 판단한다.
// 좌표는 확인에만 쓰고 저장하거나 기록하지 않는다.
export async function collectStamp(
  contentId: number,
  // 위치 확인을 켰을 때만 보낸다.
  here?: { latitude: number; longitude: number },
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!Number.isInteger(contentId) || contentId <= 0) {
    return { ok: false, error: '잘못된 요청입니다.' };
  }
  try {
    await graphqlClient.request(
      CollectStampDocument,
      {
        contentId,
        latitude: here?.latitude ?? null,
        longitude: here?.longitude ?? null,
      },
      await viewerHeaders(),
    );
    return { ok: true };
  } catch (e) {
    return { ok: false, error: errorMessage(e) };
  }
}
