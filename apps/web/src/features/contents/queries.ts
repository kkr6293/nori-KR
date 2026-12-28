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
      homepage
      useTimeKo
      useFeeKo
      restDateKo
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
    contentImages(id: $id) {
      url
      kogl
    }
  }
`);

// 사라진(비공개) 콘텐츠인지: 상세에서 404와 "더 이상 제공되지 않음" 안내를 가른다.
export const ContentRemovedDocument = graphql(`
  query ContentRemoved($id: Int!, $category: ContentCategory!) {
    contentRemoved(id: $id, category: $category)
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

// 상세의 "주변 갈 만한 곳": 가까운 여행지와 거리
export const NearbyContentsDocument = graphql(`
  query NearbyContents($id: Int!) {
    nearbyContents(id: $id, limit: 12) {
      distanceKm
      content {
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

// 메인의 지역 지도에 찍을 진행 중인 행사의 위치
export const OngoingEventSpotsDocument = graphql(`
  query OngoingEventSpots($limit: Int, $offset: Int) {
    contents(category: EVENT, status: ONGOING, limit: $limit, offset: $offset) {
      hasMore
      items {
        id
        titleKo
        titleEn
        regionKo
        latitude
        longitude
      }
    }
  }
`);
