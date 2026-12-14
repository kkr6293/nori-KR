import { graphql } from '@/gql';

export const ContentsDocument = graphql(`
  query Contents(
    $category: ContentCategory!
    $q: String
    $status: EventStatus
    $limit: Int
    $offset: Int
  ) {
    contents(
      category: $category
      q: $q
      status: $status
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
