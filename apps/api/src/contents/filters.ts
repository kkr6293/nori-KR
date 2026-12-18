import { BadRequestException } from '@nestjs/common';

// 시·도 필터 값은 국문 시·도 이름이다. 원본에 같은 지역이 다른 이름으로 들어온 경우가 있어
// (예: 경남, 광주광역시·전라남도 → 전남광주통합특별시) 같은 지역으로 묶어서 조회한다.
const REGION_ALIASES: Record<string, string[]> = {
  경상남도: ['경남'],
  경상북도: ['경북'],
  충청남도: ['충남'],
  충청북도: ['충북'],
  전남광주통합특별시: ['광주광역시', '전라남도'],
};

export const MAX_REGIONS = 20;

export function expandRegions(
  regions: readonly string[] | null | undefined,
): string[] {
  const names = new Set<string>();
  for (const raw of (regions ?? []).slice(0, MAX_REGIONS)) {
    const name = raw.trim();
    if (!name) continue;
    names.add(name);
    for (const alias of REGION_ALIASES[name] ?? []) names.add(alias);
  }
  return [...names];
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// YYYY-MM-DD 형식의 실제 날짜만 허용한다. 비어 있으면 null.
export function parseDateFilter(
  value: string | null | undefined,
  field: string,
): string | null {
  const v = value?.trim();
  if (!v) return null;
  const date = new Date(`${v}T00:00:00Z`);
  const valid =
    DATE_RE.test(v) &&
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === v;
  if (!valid) throw new BadRequestException(`${field} must be YYYY-MM-DD`);
  return v;
}

// 다른 이름으로 들어온 지역을 정식 이름으로 합쳐 센다. 지역이 없는(null) 항목은 뺀다.
export function mergeRegionCounts(
  rows: { region: string | null; count: number }[],
): { region: string; count: number }[] {
  const canonical = new Map<string, string>();
  for (const [name, aliases] of Object.entries(REGION_ALIASES)) {
    for (const alias of aliases) canonical.set(alias, name);
  }
  const totals = new Map<string, number>();
  for (const row of rows) {
    const name = row.region?.trim();
    if (!name) continue;
    const key = canonical.get(name) ?? name;
    totals.set(key, (totals.get(key) ?? 0) + row.count);
  }
  return [...totals].map(([region, count]) => ({ region, count }));
}
