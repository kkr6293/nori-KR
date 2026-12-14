import { z } from 'zod';

// 댓글은 짧은 글이다. 글자 수 상한은 팀 확정 전 임시값이다.
export const COMMENT_MAX_LENGTH = 500;
export const COMMENT_DEFAULT_LIMIT = 10;
export const COMMENT_MAX_LIMIT = 50;

export const commentBodySchema = z
  .string()
  .trim()
  .min(1, '댓글 내용을 입력해 주세요.')
  .max(
    COMMENT_MAX_LENGTH,
    `댓글은 ${COMMENT_MAX_LENGTH}자 이하로 입력해 주세요.`,
  );

// 삭제 권한: 작성자 본인 또는 관리자
export function canDeleteComment(
  comment: { userId: number },
  viewer: { id: number; role: 'user' | 'admin' } | null,
): boolean {
  if (!viewer) return false;
  return viewer.role === 'admin' || viewer.id === comment.userId;
}

export function clampCommentPaging(
  limit: number | null | undefined,
  offset: number | null | undefined,
) {
  return {
    limit: Math.min(
      Math.max(limit ?? COMMENT_DEFAULT_LIMIT, 1),
      COMMENT_MAX_LIMIT,
    ),
    offset: Math.max(offset ?? 0, 0),
  };
}
