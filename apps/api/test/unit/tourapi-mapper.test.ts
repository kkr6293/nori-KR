import {
  cleanOverview,
  toContentInput,
  toCoordinate,
  toDay,
  toModifiedAt,
} from '../../src/tourapi/tourapi.mapper.js';

const regions = new Map([
  ['11', '서울특별시'],
  ['12', '전남광주통합특별시'],
]);

describe('toDay', () => {
  it('YYYYMMDD를 YYYY-MM-DD로 바꾼다', () => {
    expect(toDay('20261231')).toBe('2026-12-31');
  });

  it('형식이 틀리거나 없는 날짜는 null', () => {
    expect(toDay('')).toBeNull();
    expect(toDay(undefined)).toBeNull();
    expect(toDay('2026-12-31')).toBeNull();
    expect(toDay('20260231')).toBeNull();
  });
});

describe('toModifiedAt', () => {
  it('한국 시간으로 해석한다', () => {
    expect(toModifiedAt('20261119100716')?.toISOString()).toBe(
      '2026-11-19T01:07:16.000Z',
    );
  });

  it('잘못된 값은 null', () => {
    expect(toModifiedAt('abc')).toBeNull();
    expect(toModifiedAt(undefined)).toBeNull();
  });
});

describe('toCoordinate', () => {
  it('숫자로 바꾸고, 비었거나 0이면 null', () => {
    expect(toCoordinate('126.9784')).toBe(126.9784);
    expect(toCoordinate('')).toBeNull();
    expect(toCoordinate('0')).toBeNull();
    expect(toCoordinate(undefined)).toBeNull();
  });
});

describe('cleanOverview', () => {
  it('HTML 태그와 엔티티를 정리한다', () => {
    expect(
      cleanOverview('첫째 줄<br />둘째 줄<br/>&amp; <b>굵게</b>&nbsp;끝'),
    ).toBe('첫째 줄\n둘째 줄\n& 굵게 끝');
  });

  it('빈 줄이 3개 이상 이어지면 줄인다', () => {
    expect(cleanOverview('a<br><br><br><br>b')).toBe('a\n\nb');
  });

  it('내용이 없으면 null', () => {
    expect(cleanOverview('')).toBeNull();
    expect(cleanOverview(undefined)).toBeNull();
    expect(cleanOverview('<br />  ')).toBeNull();
  });
});

describe('toContentInput', () => {
  const place = {
    contentid: '127480',
    contenttypeid: '12',
    title: ' 가거도 ',
    addr1: '전남광주통합특별시 신안군 흑산면 가거도길 38-2',
    addr2: '',
    firstimage: 'https://tong.visitkorea.or.kr/a.jpg',
    mapx: '125.1263830118',
    mapy: '34.0520276802',
    lDongRegnCd: '12',
    modifiedtime: '20261119100716',
  };

  it('여행지를 변환한다', () => {
    expect(toContentInput(place, regions)).toEqual({
      sourceId: '127480',
      sourceType: 12,
      category: 'place',
      titleKo: '가거도',
      addressKo: '전남광주통합특별시 신안군 흑산면 가거도길 38-2',
      regionKo: '전남광주통합특별시',
      imageUrl: 'https://tong.visitkorea.or.kr/a.jpg',
      latitude: 34.0520276802,
      longitude: 125.1263830118,
      startDate: null,
      endDate: null,
      sourceModifiedAt: new Date('2026-11-19T01:07:16.000Z'),
    });
  });

  it('행사의 기간을 변환한다', () => {
    const result = toContentInput(
      {
        ...place,
        contenttypeid: '15',
        eventstartdate: '20260729',
        eventenddate: '20260829',
      },
      regions,
    );
    expect(result).toMatchObject({
      category: 'event',
      sourceType: 15,
      startDate: '2026-07-29',
      endDate: '2026-08-29',
    });
  });

  it('행사의 시작일을 알 수 없으면 건너뛴다', () => {
    expect(
      toContentInput(
        { ...place, contenttypeid: '15', eventstartdate: '' },
        regions,
      ),
    ).toBeNull();
  });

  it('필수 값이 없으면 건너뛴다', () => {
    expect(toContentInput({ ...place, title: ' ' }, regions)).toBeNull();
    expect(
      toContentInput({ ...place, contentid: undefined }, regions),
    ).toBeNull();
  });

  it('시·도 코드를 모르면 주소의 첫 단어를 쓴다', () => {
    expect(
      toContentInput({ ...place, lDongRegnCd: '99' }, regions)?.regionKo,
    ).toBe('전남광주통합특별시');
  });

  it('이미지가 없으면 null', () => {
    expect(
      toContentInput({ ...place, firstimage: '' }, regions)?.imageUrl,
    ).toBeNull();
  });
});

import { TourApiError, parsePage } from '../../src/tourapi/tourapi.client.js';

describe('parsePage', () => {
  const wrap = (body: unknown, code = '0000') =>
    JSON.stringify({
      response: { header: { resultCode: code, resultMsg: 'OK' }, body },
    });

  it('여러 건을 읽는다', () => {
    const page = parsePage(
      wrap({
        items: { item: [{ contentid: '1' }, { contentid: '2' }] },
        totalCount: 2,
      }),
    );
    expect(page.items).toHaveLength(2);
    expect(page.totalCount).toBe(2);
  });

  it('1건은 배열이 아닌 객체로 와도 읽는다', () => {
    const page = parsePage(
      wrap({ items: { item: { contentid: '1' } }, totalCount: 1 }),
    );
    expect(page.items).toEqual([{ contentid: '1' }]);
  });

  it('결과가 없으면 빈 목록', () => {
    const page = parsePage(wrap({ items: '', totalCount: 0 }));
    expect(page.items).toEqual([]);
    expect(page.totalCount).toBe(0);
  });

  it('오류 코드면 예외', () => {
    expect(() => parsePage(wrap({}, '0030'))).toThrow(TourApiError);
  });

  it('JSON이 아닌 응답(인증키 오류)이면 사유와 함께 예외', () => {
    const xml =
      '<OpenAPI_ServiceResponse><cmmMsgHeader><returnAuthMsg>SERVICE_KEY_IS_NOT_REGISTERED_ERROR</returnAuthMsg></cmmMsgHeader></OpenAPI_ServiceResponse>';
    expect(() => parsePage(xml)).toThrow(/SERVICE_KEY_IS_NOT_REGISTERED_ERROR/);
  });
});
