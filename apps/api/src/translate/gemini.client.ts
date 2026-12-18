import {
  RESPONSE_SCHEMA,
  SYSTEM_PROMPT,
  parseTranslations,
  type TranslateItem,
} from './translate.logic.js';

const BASE = 'https://generativelanguage.googleapis.com/v1beta/models/';

export class GeminiError extends Error {}
// 무료 한도(분당·하루)에 걸려 더 호출할 수 없을 때
export class GeminiQuotaError extends GeminiError {}

type Options = {
  apiKey: string;
  model: string;
  // 요청 사이 최소 간격. 무료 티어의 분당 한도를 넘지 않게 한다.
  minGapMs?: number;
};

// Gemini REST(generateContent)로 번역한다. 공식 SDK 없이 fetch만 쓴다.
// 키는 헤더로만 보내고, 로그나 오류 메시지에 남기지 않는다.
export class GeminiTranslator {
  calls = 0;
  private nextSlot = 0;
  private readonly minGapMs: number;

  constructor(private readonly options: Options) {
    this.minGapMs = options.minGapMs ?? 7000;
  }

  // 묶음 하나를 번역해 id별 영문을 돌려준다. 응답에서 빠지거나 어긋난 항목은 결과에 없다.
  async translate(
    batch: readonly TranslateItem[],
  ): Promise<Map<number, string>> {
    const body = JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: JSON.stringify(batch.map(({ id, text }) => ({ id, text }))),
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
      },
    });
    const text = await this.generate(body);
    return parseTranslations(text, batch);
  }

  private async generate(body: string): Promise<string> {
    // 일시적 오류(429·5xx)는 한 번 더 시도하고, 계속 실패하면 한도 초과로 보고 멈춘다.
    for (let attempt = 1; attempt <= 2; attempt++) {
      const wait = Math.max(0, this.nextSlot - Date.now());
      this.nextSlot = Date.now() + wait + this.minGapMs;
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));

      let res: Response;
      try {
        res = await fetch(`${BASE}${this.options.model}:generateContent`, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-goog-api-key': this.options.apiKey,
          },
          body,
          signal: AbortSignal.timeout(60_000),
        });
      } catch {
        if (attempt === 2) throw new GeminiError('Gemini 연결에 실패했습니다.');
        continue;
      }
      this.calls += 1;

      if (res.ok) return extractText(await res.json());
      if (res.status === 429 || res.status >= 500) {
        if (attempt === 2) {
          throw res.status === 429
            ? new GeminiQuotaError('Gemini 호출 한도에 걸렸습니다. (HTTP 429)')
            : new GeminiError(`Gemini 서버 오류입니다. (HTTP ${res.status})`);
        }
        await new Promise((r) => setTimeout(r, 15_000));
        continue;
      }
      // 키 오류·모델 이름 오류 등. 응답 본문의 짧은 이유만 남긴다.
      throw new GeminiError(
        `Gemini 요청이 거부되었습니다. (HTTP ${res.status}${await reason(res)})`,
      );
    }
    throw new GeminiError('Gemini 요청에 실패했습니다.');
  }
}

async function reason(res: Response): Promise<string> {
  try {
    const json = (await res.json()) as { error?: { status?: string } };
    return json.error?.status ? `, ${json.error.status}` : '';
  } catch {
    return '';
  }
}

function extractText(json: unknown): string {
  const parts = (
    json as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    }
  ).candidates?.[0]?.content?.parts;
  return parts?.map((p) => p.text ?? '').join('') ?? '';
}
