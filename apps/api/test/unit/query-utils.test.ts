import {
  DEFAULT_LIMIT,
  MAX_LIMIT,
  clampPaging,
  toLikePattern,
} from '../../src/contents/query-utils.js';

describe('toLikePattern', () => {
  it('앞뒤에 와일드카드를 붙인다', () => {
    expect(toLikePattern('seoul')).toBe('%seoul%');
  });

  it('사용자가 입력한 %, _, \\ 는 일반 문자로 취급한다', () => {
    expect(toLikePattern('100%_a\\b')).toBe('%100\\%\\_a\\\\b%');
  });
});

describe('clampPaging', () => {
  it('기본값', () => {
    expect(clampPaging(undefined, undefined)).toEqual({
      limit: DEFAULT_LIMIT,
      offset: 0,
    });
  });

  it('범위를 벗어나면 보정한다', () => {
    expect(clampPaging(1000, -5)).toEqual({ limit: MAX_LIMIT, offset: 0 });
    expect(clampPaging(0, 10)).toEqual({ limit: 1, offset: 10 });
  });
});
