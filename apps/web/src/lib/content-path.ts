import type { ContentCategory } from '@/gql/graphql';

// 분류별 목록 주소. 상세는 `<목록>/<id>`.
export const LIST_PATH: Record<ContentCategory, string> = {
  EVENT: '/events',
  PLACE: '/places',
  FOOD: '/food',
};

// 화면에서 부르는 이름
export const CATEGORY_NOUN: Record<ContentCategory, string> = {
  EVENT: '행사',
  PLACE: '여행지',
  FOOD: '맛집',
};

export const contentPath = (category: ContentCategory, id: number) =>
  `${LIST_PATH[category]}/${id}`;
