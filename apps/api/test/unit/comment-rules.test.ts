import {
  COMMENT_MAX_LENGTH,
  COMMENT_MAX_LIMIT,
  canDeleteComment,
  canEditComment,
  clampCommentPaging,
  isEditedComment,
  commentBodySchema,
  pickRecentComments,
  RECENT_COMMENT_MAX_LIMIT,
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

describe('canEditComment', () => {
  const comment = { userId: 1 };

  it('작성자 본인만 수정할 수 있다', () => {
    expect(canEditComment(comment, { id: 1 })).toBe(true);
    expect(canEditComment(comment, { id: 2 })).toBe(false);
  });

  it('비로그인은 수정할 수 없다', () => {
    expect(canEditComment(comment, null)).toBe(false);
  });
});

describe('isEditedComment', () => {
  const created = new Date('2026-12-18T00:00:00.000Z');

  it('수정 시각이 작성 시각과 같으면 수정된 댓글이 아니다', () => {
    expect(isEditedComment(created, created)).toBe(false);
  });

  it('1초 이내의 차이는 수정으로 보지 않는다', () => {
    expect(isEditedComment(created, new Date(created.getTime() + 1000))).toBe(
      false,
    );
  });

  it('1초보다 뒤에 수정되면 수정된 댓글이다', () => {
    expect(isEditedComment(created, new Date(created.getTime() + 1001))).toBe(
      true,
    );
  });
});

describe('pickRecentComments', () => {
  const long = (n: number) => `리뷰로 읽을 만한 길이의 댓글 내용입니다 ${n}`;

  it('짧은 댓글을 뺀다', () => {
    const rows = [
      { body: '테스트', contentId: 1 },
      { body: long(1), contentId: 1 },
    ];
    expect(pickRecentComments(rows, 5)).toEqual([rows[1]]);
  });

  it('같은 내용과 같은 콘텐츠는 먼저 나온 하나만 남긴다', () => {
    const rows = [
      { body: long(1), contentId: 1 },
      { body: long(1), contentId: 2 },
      { body: long(2), contentId: 1 },
      { body: long(3), contentId: 3 },
    ];
    expect(pickRecentComments(rows, 5)).toEqual([rows[0], rows[3]]);
  });

  it('개수를 1개에서 최대 개수 사이로 맞춘다', () => {
    const rows = Array.from({ length: 30 }, (_, i) => ({
      body: long(i),
      contentId: i,
    }));
    expect(pickRecentComments(rows, 0)).toHaveLength(1);
    expect(pickRecentComments(rows, 99)).toHaveLength(RECENT_COMMENT_MAX_LIMIT);
  });
});
