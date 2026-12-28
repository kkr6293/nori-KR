'use server';

import type { ContentCardData } from '@/components/ContentCard';
import { fetchContent } from '@/features/contents/api';

const MAX_SAVED = 24;

// 브라우저에 저장된 ID로 카드에 보여 줄 콘텐츠를 가져온다. 사라진 콘텐츠는 빠진다.
export async function fetchSavedContents(
  ids: number[],
): Promise<ContentCardData[]> {
  const valid = ids
    .filter((id) => Number.isInteger(id) && id > 0 && id <= 2_147_483_647)
    .slice(-MAX_SAVED)
    .reverse(); // 최근에 저장한 것부터
  const results = await Promise.allSettled(valid.map((id) => fetchContent(id)));
  return results.flatMap((r) =>
    r.status === 'fulfilled' && r.value ? [r.value] : [],
  );
}
