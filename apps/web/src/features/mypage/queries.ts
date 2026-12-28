import { graphql } from '@/gql';

export const MyCommentsDocument = graphql(`
  query MyComments {
    myComments {
      totalCount
      items {
        id
        body
        createdAt
        contentId
        contentCategory
        contentTitleKo
        contentTitleEn
      }
    }
  }
`);
