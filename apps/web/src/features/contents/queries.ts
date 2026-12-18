import { graphql } from '@/gql';

export const ContentsDocument = graphql(`
  query Contents(
    $category: ContentCategory!
    $q: String
    $status: EventStatus
    $regions: [String!]
    $from: String
    $to: String
    $limit: Int
    $offset: Int
  ) {
    contents(
      category: $category
      q: $q
      status: $status
      regions: $regions
      from: $from
      to: $to
      limit: $limit
      offset: $offset
    ) {
      totalCount
      hasMore
      items {
        id
        category
        titleKo
        titleEn
        regionKo
        regionEn
        addressKo
        addressEn
        imageUrl
        startDate
        endDate
        status
      }
    }
  }
`);

export const ContentDocument = graphql(`
  query Content($id: Int!) {
    content(id: $id) {
      id
      category
      titleKo
      titleEn
      overviewKo
      overviewEn
      addressKo
      addressEn
      regionKo
      regionEn
      imageUrl
      latitude
      longitude
      startDate
      endDate
      status
    }
  }
`);

// 상세 화면의 이미지 목록(대표 이미지가 맨 앞)
export const ContentImagesDocument = graphql(`
  query ContentImages($id: Int!) {
    contentImages(id: $id)
  }
`);

// 지역 필터 옆에 보여 줄 지역별 개수(지역 조건만 뺀 나머지 조건 기준)
export const RegionCountsDocument = graphql(`
  query RegionCounts(
    $category: ContentCategory!
    $q: String
    $status: EventStatus
    $from: String
    $to: String
  ) {
    contentRegionCounts(
      category: $category
      q: $q
      status: $status
      from: $from
      to: $to
    ) {
      region
      count
    }
  }
`);
