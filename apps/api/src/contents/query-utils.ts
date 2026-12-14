export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 50;

// LIKE 와일드카드(%, _)와 이스케이프 문자를 일반 문자로 취급한다.
export function toLikePattern(q: string): string {
  return `%${q.replace(/[\\%_]/g, (ch) => `\\${ch}`)}%`;
}

export function clampPaging(
  limit: number | null | undefined,
  offset: number | null | undefined,
) {
  return {
    limit: Math.min(Math.max(limit ?? DEFAULT_LIMIT, 1), MAX_LIMIT),
    offset: Math.max(offset ?? 0, 0),
  };
}
