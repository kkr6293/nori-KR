import {
  buildBatches,
  parseTranslations,
  type TranslateItem,
} from '../../src/translate/translate.logic.js';

const item = (id: number, length: number): TranslateItem => ({
  id,
  text: 'ㄱ'.repeat(length),
});

describe('buildBatches', () => {
  it('항목 수 상한으로 나눈다', () => {
    const items = Array.from({ length: 10 }, (_, i) => item(i, 10));
    const batches = buildBatches(items, 4, 10_000);
    expect(batches.map((b) => b.length)).toEqual([4, 4, 2]);
  });

  it('글자 수 상한을 넘기 전에 나눈다', () => {
    const batches = buildBatches(
      [item(1, 400), item(2, 400), item(3, 400)],
      8,
      900,
    );
    expect(batches.map((b) => b.map((i) => i.id))).toEqual([[1, 2], [3]]);
  });

  it('상한보다 긴 항목도 혼자 한 묶음으로 보낸다', () => {
    const batches = buildBatches([item(1, 50), item(2, 5000)], 8, 1000);
    expect(batches.map((b) => b.map((i) => i.id))).toEqual([[1], [2]]);
  });

  it('빈 입력은 빈 목록', () => {
    expect(buildBatches([])).toEqual([]);
  });
});

describe('parseTranslations', () => {
  const batch = [
    { id: 1, text: '경복궁은 조선의 궁궐이다.' },
    { id: 2, text: '무료 입장' },
  ];

  it('입력과 맞는 번역을 id별로 돌려준다', () => {
    const raw = JSON.stringify([
      { id: 2, en: ' Free admission ' },
      { id: 1, en: 'Gyeongbokgung is a palace of the Joseon dynasty.' },
    ]);
    const result = parseTranslations(raw, batch);
    expect(result.get(1)).toBe(
      'Gyeongbokgung is a palace of the Joseon dynasty.',
    );
    expect(result.get(2)).toBe('Free admission');
  });

  it('모르는 id, 빈 번역, 타입이 틀린 항목은 뺀다', () => {
    const raw = JSON.stringify([
      { id: 99, en: 'x' },
      { id: 1, en: '   ' },
      { id: '2', en: 'Free' },
      { id: 2 },
      null,
    ]);
    expect(parseTranslations(raw, batch).size).toBe(0);
  });

  it('원문보다 지나치게 긴 번역은 잘못된 응답으로 보고 뺀다', () => {
    const raw = JSON.stringify([{ id: 2, en: 'a'.repeat(500) }]);
    expect(parseTranslations(raw, batch).size).toBe(0);
  });

  it('같은 id가 여러 번 오면 첫 번째만 쓴다', () => {
    const raw = JSON.stringify([
      { id: 2, en: 'Free' },
      { id: 2, en: 'No charge' },
    ]);
    expect(parseTranslations(raw, batch).get(2)).toBe('Free');
  });

  it('JSON이 아니거나 배열이 아니면 빈 결과', () => {
    expect(parseTranslations('not json', batch).size).toBe(0);
    expect(parseTranslations('{"id":1,"en":"x"}', batch).size).toBe(0);
    expect(parseTranslations('', batch).size).toBe(0);
  });
});
