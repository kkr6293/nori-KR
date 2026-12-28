import { graphql } from '@/gql';

export const CommentsDocument = graphql(`
  query Comments($contentId: Int!, $limit: Int, $offset: Int) {
    comments(contentId: $contentId, limit: $limit, offset: $offset) {
      totalCount
      hasMore
      items {
        id
        body
        createdAt
        canDelete
        canEdit
        edited
        author {
          displayName
          pictureUrl
        }
      }
    }
  }
`);

export const CreateCommentDocument = graphql(`
  mutation CreateComment($contentId: Int!, $body: String!) {
    createComment(contentId: $contentId, body: $body) {
      id
      body
      createdAt
      canDelete
      canEdit
      edited
      author {
        displayName
        pictureUrl
      }
    }
  }
`);

export const DeleteCommentDocument = graphql(`
  mutation DeleteComment($id: Int!) {
    deleteComment(id: $id)
  }
`);

export const UpdateCommentDocument = graphql(`
  mutation UpdateComment($id: Int!, $body: String!) {
    updateComment(id: $id, body: $body) {
      id
      body
      createdAt
      canDelete
      canEdit
      edited
      author {
        displayName
        pictureUrl
      }
    }
  }
`);

export const RecentCommentsDocument = graphql(`
  query RecentComments($limit: Int) {
    recentComments(limit: $limit) {
      id
      body
      contentId
      contentCategory
      contentTitleKo
      contentTitleEn
      author {
        displayName
        pictureUrl
      }
    }
  }
`);
