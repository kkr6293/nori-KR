import type { MetadataRoute } from 'next';
import { cacheLife } from 'next/cache';
import { graphqlClient } from '@/lib/graphql';
import { SITE_URL } from '@/lib/site';

const PAGE = 50; // API의 한 번 최대 개수
const CONCURRENCY = 6;
const MAX_URLS = 40_000; // sitemap 한 파일의 상한(50,000)보다 작게

const QUERY = `
  query SitemapContents($category: ContentCategory!, $offset: Int!) {
    contents(category: $category, limit: ${PAGE}, offset: $offset) {
      totalCount
      items { id }
    }
  }
`;

type Result = { contents: { totalCount: number; items: { id: number }[] } };

async function fetchIds(
  category: 'EVENT' | 'PLACE' | 'FOOD',
): Promise<number[]> {
  const first = await graphqlClient.request<Result>(QUERY, {
    category,
    offset: 0,
  });
  const ids = first.contents.items.map((i) => i.id);
  const offsets: number[] = [];
  for (let o = PAGE; o < first.contents.totalCount; o += PAGE) offsets.push(o);

  // 여러 쪽을 조금씩 나눠 동시에 가져온다.
  for (let i = 0; i < offsets.length; i += CONCURRENCY) {
    const pages = await Promise.all(
      offsets
        .slice(i, i + CONCURRENCY)
        .map((offset) =>
          graphqlClient.request<Result>(QUERY, { category, offset }),
        ),
    );
    for (const page of pages) ids.push(...page.contents.items.map((i) => i.id));
  }
  return ids;
}

// 기본 목록(종료되지 않은 행사 + 모든 여행지)의 상세 주소를 담는다. 몇 시간 동안 기억해 둔다.
// API에 닿지 못하면(예: 빌드 중) 고정 주소만 담는다.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheLife('hours');

  const fixed: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/events`, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/places`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/food`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE_URL}/guide`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.1 },
  ];

  try {
    const [events, places, foods] = await Promise.all([
      fetchIds('EVENT'),
      fetchIds('PLACE'),
      fetchIds('FOOD'),
    ]);
    const detail = (path: string, ids: number[], priority: number) =>
      ids.map((id) => ({
        url: `${SITE_URL}/${path}/${id}`,
        changeFrequency: 'weekly' as const,
        priority,
      }));
    return [
      ...fixed,
      ...detail('events', events, 0.8),
      ...detail('places', places, 0.6),
      ...detail('food', foods, 0.5),
    ].slice(0, MAX_URLS);
  } catch {
    return fixed;
  }
}
