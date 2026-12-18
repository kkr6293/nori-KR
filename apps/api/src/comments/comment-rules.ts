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

// 수정 권한: 작성자 본인만(관리자도 남의 댓글은 수정하지 못하고 삭제만 한다)
export function canEditComment(
  comment: { userId: number },
  viewer: { id: number } | null,
): boolean {
  return viewer !== null && viewer.id === comment.userId;
}

// 수정한 댓글인지: 수정 시각이 작성 시각보다 뚜렷하게 늦으면 수정된 것으로 본다.
// 작성 직후 두 값이 밀리초 단위로 달라질 수 있어 1초의 여유를 둔다.
export const EDITED_THRESHOLD_MS = 1000;

export function isEditedComment(createdAt: Date, updatedAt: Date): boolean {
  return updatedAt.getTime() - createdAt.getTime() > EDITED_THRESHOLD_MS;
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
