import {
  COMMENT_MAX_LENGTH,
  COMMENT_MAX_LIMIT,
  canDeleteComment,
  clampCommentPaging,
  commentBodySchema,
} from '../../src/comments/comment-rules.js';

describe('commentBodySchema', () => {
  it('앞뒤 공백을 제거한다', () => {
    expect(commentBodySchema.parse('  hello  ')).toBe('hello');
  });

  it('빈 내용과 공백뿐인 내용은 거부한다', () => {
    expect(commentBodySchema.safeParse('').success).toBe(false);
    expect(commentBodySchema.safeParse('   \n ').success).toBe(false);
  });

  it('최대 길이를 넘으면 거부한다', () => {
    expect(
      commentBodySchema.safeParse('a'.repeat(COMMENT_MAX_LENGTH)).success,
    ).toBe(true);
    expect(
      commentBodySchema.safeParse('a'.repeat(COMMENT_MAX_LENGTH + 1)).success,
    ).toBe(false);
  });
});

describe('canDeleteComment', () => {
  const comment = { userId: 1 };

  it('비로그인은 삭제할 수 없다', () => {
    expect(canDeleteComment(comment, null)).toBe(false);
  });

  it('작성자 본인은 삭제할 수 있다', () => {
    expect(canDeleteComment(comment, { id: 1, role: 'user' })).toBe(true);
  });

  it('다른 회원은 삭제할 수 없다', () => {
    expect(canDeleteComment(comment, { id: 2, role: 'user' })).toBe(false);
  });

  it('관리자는 모든 댓글을 삭제할 수 있다', () => {
    expect(canDeleteComment(comment, { id: 2, role: 'admin' })).toBe(true);
  });
});

describe('clampCommentPaging', () => {
  it('범위를 벗어나면 보정한다', () => {
    expect(clampCommentPaging(undefined, undefined)).toEqual({
      limit: 10,
      offset: 0,
    });
    expect(clampCommentPaging(9999, -1)).toEqual({
      limit: COMMENT_MAX_LIMIT,
      offset: 0,
    });
  });
});
