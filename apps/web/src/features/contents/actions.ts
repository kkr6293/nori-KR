'use server';

import type { ContentCategory, EventStatus } from '@/gql/graphql';
import { fetchContents } from './api';

const CATEGORIES: ContentCategory[] = ['EVENT', 'PLACE'];
const STATUSES: EventStatus[] = ['UPCOMING', 'ONGOING', 'ENDED'];

// "더 보기" 요청. Server Action은 누구나 호출할 수 있으므로 입력값을 다시 검증한다.
export async function loadMoreContents(input: {
  category: string;
  q?: string | undefined;
  status?: string | undefined;
  offset: number;
}) {
  const category = CATEGORIES.find((v) => v === input.category);
  if (!category) throw new Error('Invalid category');
  const status = STATUSES.find((v) => v === input.status);
  const offset = Number.isInteger(input.offset) ? Math.max(input.offset, 0) : 0;
  const q = input.q?.slice(0, 100);

  return fetchContents({ category, q, status, offset });
}
