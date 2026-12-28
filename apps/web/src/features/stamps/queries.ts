import { graphql } from '@/gql';

export const MyStampsDocument = graphql(`
  query MyStamps($contentId: Int) {
    myStamps(contentId: $contentId) {
      contentId
      category
      titleKo
      titleEn
      regionKo
      isPublic
      createdAt
    }
  }
`);

export const CollectStampDocument = graphql(`
  mutation CollectStamp($contentId: Int!, $latitude: Float, $longitude: Float) {
    collectStamp(
      contentId: $contentId
      latitude: $latitude
      longitude: $longitude
    ) {
      contentId
    }
  }
`);
