import { graphqlClient } from '@/lib/graphql';
import type { ContentCategory, EventStatus } from '@/gql/graphql';
import {
  ContentDocument,
  ContentImagesDocument,
  ContentRemovedDocument,
  ContentsDocument,
  NearbyContentsDocument,
  OngoingEventSpotsDocument,
  RegionCountsDocument,
} from './queries';

export const PAGE_SIZE = 12;

export type ContentsParams = {
  category: ContentCategory;
  q?: string | undefined;
  status?: EventStatus | undefined;
  // 국문 시·도 이름
  regions?: string[] | undefined;
  // 기간(YYYY-MM-DD), 행사만
  from?: string | undefined;
  to?: string | undefined;
  offset?: number | undefined;
};

export async function fetchContents({
  category,
  q,
  status,
  regions,
  from,
  to,
  offset = 0,
}: ContentsParams) {
  const data = await graphqlClient.request(ContentsDocument, {
    category,
    q: q || null,
    status: status ?? null,
    regions: regions?.length ? regions : null,
    from: from || null,
    to: to || null,
    limit: PAGE_SIZE,
    offset,
  });
  return data.contents;
}

export async function fetchContent(id: number) {
  const data = await graphqlClient.request(ContentDocument, { id });
  return data.content;
}

// 상세 이미지 목록. 실패해도 화면은 대표 이미지만으로 그려지도록 빈 목록을 돌려준다.
export async function fetchContentImages(
  id: number,
): Promise<{ url: string; kogl: number | null }[]> {
  try {
    const data = await graphqlClient.request(ContentImagesDocument, { id });
    return data.contentImages;
  } catch {
    return [];
  }
}

// 조회 실패는 "아님"으로 본다(일반 404로 떨어진다).
export async function fetchContentRemoved(
  id: number,
  category: ContentCategory,
): Promise<boolean> {
  try {
    const data = await graphqlClient.request(ContentRemovedDocument, {
      id,
      category,
    });
    return data.contentRemoved;
  } catch {
    return false;
  }
}

// 국문 시·도 이름 → 개수
export async function fetchRegionCounts({
  category,
  q,
  status,
  from,
  to,
}: Omit<ContentsParams, 'regions' | 'offset'>) {
  const data = await graphqlClient.request(RegionCountsDocument, {
    category,
    q: q || null,
    status: status ?? null,
    from: from || null,
    to: to || null,
  });
  return new Map(data.contentRegionCounts.map((r) => [r.region, r.count]));
}

export async function fetchNearby(id: number) {
  const data = await graphqlClient.request(NearbyContentsDocument, { id });
  return data.nearbyContents;
}

// 진행 중인 행사의 위치 전체. 한 번에 받을 수 있는 개수가 정해져 있어 나눠 받는다(최대 5번).
export async function fetchOngoingEventSpots() {
  const limit = 50;
  const spots = [];
  for (let page = 0; page < 5; page++) {
    // oxlint-disable-next-line no-await-in-loop -- 다음 쪽이 있는지 알아야 이어서 받는다.
    const { contents } = await graphqlClient.request(
      OngoingEventSpotsDocument,
      { limit, offset: page * limit },
    );
    spots.push(...contents.items);
    if (!contents.hasMore || contents.items.length === 0) break;
  }
  return spots;
}
