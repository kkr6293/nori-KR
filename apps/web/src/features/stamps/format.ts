// 도장 받은 날(KST) 'YYYY.MM.DD'
export function formatStampDate(iso: string): string {
  return new Date(Date.parse(iso) + 9 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10)
    .replaceAll('-', '.');
}
