import { BadRequestException } from '@nestjs/common';
import {
  expandRegions,
  mergeRegionCounts,
  parseDateFilter,
} from '../../src/contents/filters.js';

describe('expandRegions', () => {
  it('없으면 빈 목록', () => {
    expect(expandRegions(undefined)).toEqual([]);
    expect(expandRegions([' ', ''])).toEqual([]);
  });

  it('같은 지역의 다른 이름을 함께 조회한다', () => {
    expect(expandRegions(['경상남도'])).toEqual(['경상남도', '경남']);
    expect(expandRegions(['전남광주통합특별시'])).toEqual([
      '전남광주통합특별시',
      '광주광역시',
      '전라남도',
    ]);
  });

  it('중복을 제거하고 공백을 다듬는다', () => {
    expect(expandRegions([' 서울특별시', '서울특별시'])).toEqual([
      '서울특별시',
    ]);
  });
});

describe('parseDateFilter', () => {
  it('비어 있으면 null', () => {
    expect(parseDateFilter(undefined, 'from')).toBeNull();
    expect(parseDateFilter('  ', 'from')).toBeNull();
  });

  it('올바른 날짜는 그대로', () => {
    expect(parseDateFilter('2026-12-31', 'to')).toBe('2026-12-31');
  });

  it('형식이나 실제 날짜가 틀리면 BAD_REQUEST', () => {
    expect(() => parseDateFilter('2026-2-3', 'from')).toThrow(
      BadRequestException,
    );
    expect(() => parseDateFilter('2027-13-01', 'from')).toThrow(
      BadRequestException,
    );
    expect(() => parseDateFilter('2026-02-30', 'from')).toThrow(
      BadRequestException,
    );
  });
});

describe('mergeRegionCounts', () => {
  it('다른 이름으로 들어온 지역을 정식 이름으로 합친다', () => {
    expect(
      mergeRegionCounts([
        { region: '경상남도', count: 3 },
        { region: '경남', count: 2 },
        { region: '광주광역시', count: 1 },
        { region: '서울특별시', count: 5 },
        { region: null, count: 9 },
      ]),
    ).toEqual([
      { region: '경상남도', count: 5 },
      { region: '전남광주통합특별시', count: 1 },
      { region: '서울특별시', count: 5 },
    ]);
  });
});
