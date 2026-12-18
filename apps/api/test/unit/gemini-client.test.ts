import {
  GeminiError,
  GeminiQuotaError,
  GeminiTranslator,
} from '../../src/translate/gemini.client.js';

const batch = [
  { id: 1, text: '경복궁은 조선의 궁궐이다.' },
  { id: 2, text: '무료 입장' },
];

const okResponse = (text: string) =>
  new Response(
    JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }),
    { status: 200 },
  );

const translator = () =>
  new GeminiTranslator({ apiKey: 'test-key', model: 'm', minGapMs: 0 });

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('GeminiTranslator', () => {
  it('번역을 돌려주고 키는 헤더로만 보낸다', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      okResponse(
        JSON.stringify([
          { id: 1, en: 'Gyeongbokgung is a palace.' },
          { id: 2, en: 'Free admission' },
        ]),
      ),
    );

    const result = await translator().translate(batch);

    expect(result.get(2)).toBe('Free admission');
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(String(url)).not.toContain('test-key');
    expect((init as RequestInit).headers).toMatchObject({
      'x-goog-api-key': 'test-key',
    });
  });

  it('요청 본문에 원문 항목과 JSON 응답 설정이 들어간다', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(okResponse('[]'));
    await translator().translate(batch);
    const body = JSON.parse(
      String((fetchMock.mock.calls[0]![1] as RequestInit).body),
    );
    expect(body.generationConfig.responseMimeType).toBe('application/json');
    expect(body.contents[0].parts[0].text).toContain('무료 입장');
  });

  it('429가 두 번 오면 한도 오류로 멈춘다', async () => {
    vi.useFakeTimers();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('{}', { status: 429 }),
    );
    const promise = translator().translate(batch);
    const assertion = expect(promise).rejects.toBeInstanceOf(GeminiQuotaError);
    await vi.advanceTimersByTimeAsync(20_000);
    await assertion;
  });

  it('키·모델 오류(400대)는 다시 시도하지 않고 이유만 알린다', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ error: { status: 'INVALID_ARGUMENT' } }), {
        status: 400,
      }),
    );
    const error = await translator()
      .translate(batch)
      .catch((e: unknown) => e);
    expect(error).toBeInstanceOf(GeminiError);
    expect(error).not.toBeInstanceOf(GeminiQuotaError);
    expect(String((error as Error).message)).toContain('INVALID_ARGUMENT');
    expect(String((error as Error).message)).not.toContain('test-key');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('응답이 비어 있으면 빈 결과', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('{}', { status: 200 }),
    );
    expect((await translator().translate(batch)).size).toBe(0);
  });
});
