import { ClientError } from 'graphql-request';
import { graphqlClient } from '@/lib/graphql';
import { viewerHeaders } from '@/lib/viewer';
import {
  CommentsDocument,
  CreateCommentDocument,
  DeleteCommentDocument,
  UpdateCommentDocument,
} from './queries';

export const COMMENT_PAGE_SIZE = 6;

export async function fetchComments(contentId: number, offset = 0) {
  const data = await graphqlClient.request(
    CommentsDocument,
    { contentId, limit: COMMENT_PAGE_SIZE, offset },
    await viewerHeaders(),
  );
  return data.comments;
}

export async function createComment(contentId: number, body: string) {
  const data = await graphqlClient.request(
    CreateCommentDocument,
    { contentId, body },
    await viewerHeaders(),
  );
  return data.createComment;
}

export async function updateComment(id: number, body: string) {
  const data = await graphqlClient.request(
    UpdateCommentDocument,
    { id, body },
    await viewerHeaders(),
  );
  return data.updateComment;
}

export async function deleteComment(id: number) {
  await graphqlClient.request(
    DeleteCommentDocument,
    { id },
    await viewerHeaders(),
  );
}

// API가 돌려준 오류 메시지를 사용자에게 보여 줄 문장으로 바꾼다.
export function errorMessage(error: unknown): string {
  if (error instanceof ClientError) {
    return error.response.errors?.[0]?.message ?? 'Something went wrong.';
  }
  return 'Something went wrong. Please try again.';
}
