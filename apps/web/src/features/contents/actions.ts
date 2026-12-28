'use server';

import type { ContentCategory, EventStatus } from '@/gql/graphql';
import { fetchContents } from './api';
import { REGION_OPTIONS } from './format';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const CATEGORIES: ContentCategory[] = ['EVENT', 'PLACE', 'FOOD'];
const STATUSES: EventStatus[] = ['UPCOMING', 'ONGOING', 'ENDED'];

// "더 보기" 요청. Server Action은 누구나 호출할 수 있으므로 입력값을 다시 검증한다.
export async function loadMoreContents(input: {
  category: string;
  q?: string | undefined;
  status?: string | undefined;
  regions?: string[] | undefined;
  from?: string | undefined;
  to?: string | undefined;
  offset: number;
}) {
  const category = CATEGORIES.find((v) => v === input.category);
  if (!category) throw new Error('Invalid category');
  const status = STATUSES.find((v) => v === input.status);
  const offset = Number.isInteger(input.offset) ? Math.max(input.offset, 0) : 0;
  const q = input.q?.slice(0, 100);
  const regions = REGION_OPTIONS.filter((r) =>
    input.regions?.includes(r.ko),
  ).map((r) => r.ko);
  const from = DATE_RE.test(input.from ?? '') ? input.from : undefined;
  const to = DATE_RE.test(input.to ?? '') ? input.to : undefined;

  return fetchContents({ category, q, status, regions, from, to, offset });
}
