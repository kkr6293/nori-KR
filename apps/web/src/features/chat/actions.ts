'use server';

import type { ContentCategory } from '@/gql/graphql';
import { fetchContents } from '@/features/contents/api';
import {
  formatDateRange,
  pickRegionShort,
  pickText,
} from '@/features/contents/format';
import { kstToday } from '@/features/contents/quick-periods';
import { GUIDE_TOPICS } from '@/features/guide/topics';
import { CATEGORY_NOUN, contentPath, LIST_PATH } from '@/lib/content-path';
import type { T } from '@/lib/i18n/core';
import { getT } from '@/lib/i18n/server';
import { parseQuestion, type ChatQuery } from './parse';

export type ChatItem = {
  href: string;
  title: string;
  sub: string;
  imageUrl: string | null;
};

export type ChatAnswer = {
  text: string;
  items?: ChatItem[];
  more?: { href: string; label: string };
};

const COUNT = 3;
const HELP =
  '지역이나 축제 이름으로 물어보세요. 예: "부산 축제", "서울 맛집", "교통카드"';

type Search = Extract<ChatQuery, { kind: 'search' }>;

async function search(query: Search, category: ContentCategory) {
  const isEvent = category === 'EVENT';
  return fetchContents({
    category,
    q: query.q ?? undefined,
    regions: query.region ? [query.region.ko] : undefined,
    from: isEvent ? query.period?.from : undefined,
    to: isEvent ? query.period?.to : undefined,
  });
}

function listHref(query: Search, category: ContentCategory, q: string | null) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (query.region) params.set('region', query.region.key);
  if (category === 'EVENT' && query.period) {
    params.set('from', query.period.from);
    params.set('to', query.period.to);
  }
  const qs = params.toString();
  return qs ? `${LIST_PATH[category]}?${qs}` : LIST_PATH[category];
}

async function answerSearch(query: Search, t: T): Promise<ChatAnswer> {
  // 분류를 말하지 않았으면: 검색어가 있으면 세 분류를 차례로, 없으면 축제.
  const categories: ContentCategory[] = query.category
    ? [query.category]
    : query.q
      ? ['EVENT', 'PLACE', 'FOOD']
      : ['EVENT'];

  // 검색어로 못 찾았는데 지역·분류를 말했으면, 검색어를 빼고 다시 찾는다.
  const attempts: Search[] = [query];
  if (query.q && (query.region || query.category || query.period)) {
    attempts.push({ ...query, q: null });
  }

  for (const attempt of attempts) {
    for (const category of categories) {
      const page = await search(attempt, category);
      if (page.totalCount === 0) continue;

      const scope = [
        attempt.period && category === 'EVENT' ? t(attempt.period.label) : null,
        attempt.region ? t(attempt.region.label) : null,
        attempt.q ? `“${attempt.q}”` : null,
        t(CATEGORY_NOUN[category]),
      ]
        .filter(Boolean)
        .join(' ');
      const dropped =
        query.q && !attempt.q
          ? `${t('“{q}”은(는) 못 찾았어요. 대신', { q: query.q })} `
          : '';

      return {
        text: `${dropped}${t('{scope} {n}건을 찾았어요.', {
          scope,
          n: page.totalCount.toLocaleString('en-US'),
        })}`,
        items: page.items.slice(0, COUNT).map((item) => ({
          href: contentPath(item.category, item.id),
          title: pickText(item.titleEn, item.titleKo, t.lang) ?? '',
          sub:
            formatDateRange(item.startDate, item.endDate) ??
            pickRegionShort(item.regionEn, item.regionKo, t.lang) ??
            '',
          imageUrl: item.imageUrl ?? null,
        })),
        more: {
          href: listHref(attempt, category, attempt.q),
          label: t('전체 보기'),
        },
      };
    }
  }
  return { text: `${t('조건에 맞는 곳을 찾지 못했어요.')} ${t(HELP)}` };
}

// Server Action은 누구나 호출할 수 있으므로 길이를 제한한다(parseQuestion에서 100자).
export async function askChat(input: string): Promise<ChatAnswer> {
  const t = await getT();
  const query = parseQuestion(String(input), kstToday());

  if (query.kind === 'guide') {
    const topic = GUIDE_TOPICS.find(({ id }) => id === query.topicId);
    const lines =
      topic?.items
        .filter((item) => query.terms.includes(item.term))
        .map((item) => `${t(item.term)} · ${t(item.text)}`) ?? [];
    return {
      text: lines.join('\n'),
      more: { href: `/guide#${query.topicId}`, label: t('여행 가이드 보기') },
    };
  }
  if (query.kind === 'unknown') return { text: t(HELP) };
  return answerSearch(query, t);
}
