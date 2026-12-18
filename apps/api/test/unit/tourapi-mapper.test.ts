import {
  cleanOverview,
  extractHomepage,
  parseKogl,
  toContentInput,
  toCoordinate,
  toDay,
  toIntroFields,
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

import {
  coordinateKey,
  normalizeName,
  pickMatch,
  splitEnglishTitle,
  toEnglishInput,
} from '../../src/tourapi/tourapi.mapper.js';

describe('splitEnglishTitle', () => {
  it('영문 (한글) 형태를 나눈다', () => {
    expect(splitEnglishTitle('Anmokhaebyeon Beach (안목해변)')).toEqual({
      en: 'Anmokhaebyeon Beach',
      ko: '안목해변',
    });
  });

  it('한글 (영문) 형태도 나눈다', () => {
    expect(splitEnglishTitle('추암조각공원 (Chuam Sculpture Park)')).toEqual({
      en: 'Chuam Sculpture Park',
      ko: '추암조각공원',
    });
  });

  it('국문 이름 안에 괄호가 있어도 바깥 괄호를 기준으로 나눈다', () => {
    expect(
      splitEnglishTitle(
        'Albong Peak [Ulleungdo and Dokdo Island National Geopark] (알봉 (울릉도, 독도 국가지질공원))',
      ),
    ).toEqual({
      en: 'Albong Peak [Ulleungdo and Dokdo Island National Geopark]',
      ko: '알봉 (울릉도, 독도 국가지질공원)',
    });
  });

  it('한쪽만 있으면 나머지는 비운다', () => {
    expect(splitEnglishTitle('Seoul Tower')).toEqual({
      en: 'Seoul Tower',
      ko: '',
    });
    expect(splitEnglishTitle('남산타워')).toEqual({ en: '', ko: '남산타워' });
  });
});

describe('normalizeName / coordinateKey', () => {
  it('공백·가운뎃점·괄호를 무시한다', () => {
    expect(normalizeName('3·15 해양누리공원')).toBe(
      normalizeName('3.15해양누리공원'),
    );
    expect(normalizeName('알봉 (울릉도)')).toBe('알봉울릉도');
  });

  it('좌표는 소수 넷째 자리까지 같으면 같은 키', () => {
    // 위도·경도 순서: (위도, 경도)
    expect(coordinateKey('37.47899', '129.15863')).toBe('37.4790,129.1586');
    expect(coordinateKey(37.478994, 129.158632)).toBe('37.4790,129.1586');
    expect(coordinateKey(0, 0)).toBeNull();
    expect(coordinateKey(undefined, '1')).toBeNull();
  });
});

describe('pickMatch', () => {
  const candidates = [
    { id: 1, titleKo: '안목해변' },
    { id: 2, titleKo: '강릉커피거리' },
  ];

  it('이름이 맞는 하나를 고른다', () => {
    expect(pickMatch('안목 해변', candidates)).toEqual({
      id: 1,
      titleKo: '안목해변',
    });
  });

  it('이름이 맞는 후보가 없으면 null (같은 좌표라도 연결하지 않는다)', () => {
    expect(pickMatch('아차산생태공원', candidates)).toBeNull();
  });

  it('후보가 둘 이상 맞으면 null', () => {
    expect(
      pickMatch('안목해변', [
        { id: 1, titleKo: '안목해변' },
        { id: 3, titleKo: '안목해변 카페' },
      ]),
    ).toBeNull();
  });

  it('너무 짧은 이름은 null', () => {
    expect(pickMatch('a', candidates)).toBeNull();
  });
});

describe('toEnglishInput', () => {
  it('영문 제목·주소·지역을 만든다', () => {
    const result = toEnglishInput(
      {
        title: 'Chuam Sculpture Park (추암조각공원)',
        addr1: '17-1 Chotdaebawi-gil, Donghae-si, Gangwon-do',
        addr2: '',
        mapx: '129.1586322942',
        mapy: '37.4789943211',
        lDongRegnCd: '51',
      },
      new Map([['51', 'Gangwon-do']]),
    );
    expect(result).toEqual({
      koreanName: '추암조각공원',
      key: '37.4790,129.1586',
      english: {
        titleEn: 'Chuam Sculpture Park',
        addressEn: '17-1 Chotdaebawi-gil, Donghae-si, Gangwon-do',
        regionEn: 'Gangwon-do',
      },
    });
  });

  it('한쪽 이름만 있으면 null', () => {
    expect(toEnglishInput({ title: 'Seoul Tower' }, new Map())).toBeNull();
  });
});

describe('extractHomepage', () => {
  it('문장 안의 첫 주소를 뽑는다', () => {
    expect(
      extractHomepage(
        '공식 홈페이지 https://www.thepainters.co.kr/\n공식 인스타그램 https://www.instagram.com/painters_official/',
      ),
    ).toBe('https://www.thepainters.co.kr/');
  });

  it('HTML 링크의 href를 쓴다', () => {
    expect(
      extractHomepage(
        '<a href="http://example.com/a" target="_blank">링크</a>',
      ),
    ).toBe('http://example.com/a');
  });

  it('스킴이 없는 www 주소에는 https를 붙인다', () => {
    expect(extractHomepage('www.example.com')).toBe('https://www.example.com/');
  });

  it('끝의 구두점은 뗀다', () => {
    expect(extractHomepage('(https://example.com/x).')).toBe(
      'https://example.com/x',
    );
  });

  it('http/https가 아닌 주소와 주소가 없는 글은 null', () => {
    expect(extractHomepage('<a href="javascript:alert(1)">x</a>')).toBeNull();
    expect(extractHomepage('문의 전화 02-123-4567')).toBeNull();
    expect(extractHomepage('')).toBeNull();
    expect(extractHomepage(undefined)).toBeNull();
  });
});

describe('toIntroFields', () => {
  it('관광지(12)는 이용 시간과 쉬는 날', () => {
    expect(
      toIntroFields(12, { usetime: '상시 개방', restdate: '연중무휴' }),
    ).toEqual({
      useTimeKo: '상시 개방',
      useFeeKo: null,
      restDateKo: '연중무휴',
    });
  });

  it('문화시설(14)은 이용 시간·요금·쉬는 날, HTML은 일반 글로', () => {
    expect(
      toIntroFields(14, {
        usetimeculture: '10:00~18:00<br />(입장 마감 17:30)',
        usefee: '무료',
        restdateculture: '매주 월요일',
      }),
    ).toEqual({
      useTimeKo: '10:00~18:00\n(입장 마감 17:30)',
      useFeeKo: '무료',
      restDateKo: '매주 월요일',
    });
  });

  it('행사(15)는 공연 시간과 요금(usetimefestival)', () => {
    expect(
      toIntroFields(15, { playtime: '14:00 / 17:00', usetimefestival: '무료' }),
    ).toEqual({
      useTimeKo: '14:00 / 17:00',
      useFeeKo: '무료',
      restDateKo: null,
    });
  });

  it('빈 값은 null, 너무 긴 글은 1000자로 자른다', () => {
    expect(
      toIntroFields(12, { usetime: '  ', restdate: '' }).useTimeKo,
    ).toBeNull();
    expect(
      toIntroFields(12, { usetime: 'a'.repeat(1500) }).useTimeKo,
    ).toHaveLength(1000);
  });

  it('모르는 유형은 모두 null', () => {
    expect(toIntroFields(39, { usetime: 'x' })).toEqual({
      useTimeKo: null,
      useFeeKo: null,
      restDateKo: null,
    });
  });
});

describe('parseKogl', () => {
  it('Type1~Type4를 1~4로 바꾼다', () => {
    expect(parseKogl('Type1')).toBe(1);
    expect(parseKogl('Type3')).toBe(3);
    expect(parseKogl(' type4 ')).toBe(4);
  });

  it('비었거나 모르는 값은 null', () => {
    expect(parseKogl('')).toBeNull();
    expect(parseKogl(undefined)).toBeNull();
    expect(parseKogl('Type5')).toBeNull();
    expect(parseKogl('other')).toBeNull();
  });
});
