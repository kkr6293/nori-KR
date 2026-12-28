// AI 없이 질문을 해석한다: 정해 둔 단어로 가이드 답변 또는 검색 조건(분류·지역·기간·검색어)을 고른다.
import type { ContentCategory } from '@/gql/graphql';
import { REGION_OPTIONS } from '@/features/contents/format';
import { quickPeriods } from '@/features/contents/quick-periods';

export type ChatQuery =
  | { kind: 'guide'; topicId: string; terms: string[] }
  | {
      kind: 'search';
      // 말하지 않았으면 null(검색어만 있는 경우)
      category: ContentCategory | null;
      region: (typeof REGION_OPTIONS)[number] | null;
      period: { label: string; from: string; to: string } | null;
      q: string | null;
    }
  | { kind: 'unknown' };

// [질문에 들어 있는 말, 가이드 항목, 그 안의 용어들]
const GUIDE_RULES: [RegExp, string, string[]][] = [
  [/경찰|112|도둑|분실|잃어버|police|stolen|\blost\b/i, 'emergency', ['112']],
  [
    /구급|응급|119|화재|다쳤|아파|ambulance|\bfire\b|injured|\bhurt\b/i,
    'emergency',
    ['119'],
  ],
  [/통역|1330|관광\s*안내|interpret|translat/i, 'emergency', ['1330']],
  [/비자|체류|1345|\bvisa\b/i, 'emergency', ['1345']],
  [/긴급|비상|emergency/i, 'emergency', ['112', '119', '1330', '1345']],
  [
    /교통\s*카드|티머니|t-?money|transit\s*card|transport(ation)?\s*card/i,
    'transport',
    ['교통카드', '타고 내릴 때'],
  ],
  [/환승|\btransfer/i, 'transport', ['타고 내릴 때']],
  [
    /지하철\s*(좌석|자리)|임산부|교통약자|(subway|priority)\s*seat/i,
    'transport',
    ['지하철 좌석'],
  ],
  [/길\s*찾|지도|directions|map\s*app|\bmaps?\b/i, 'transport', ['지도 앱']],
  [/팁|\btip(s|ping)?\b/i, 'food', ['팁']],
  [/주문|키오스크|\border(ing)?\b|kiosk/i, 'food', ['주문']],
  [/반찬|물은|side\s*dish|\bwater\b/i, 'food', ['물과 반찬']],
  [/계산은|계산\s*어|pay\s*the\s*bill|\bbill\b/i, 'food', ['계산']],
  [/신발|\bshoes?\b/i, 'manners', ['신발']],
  [/예절|예의|매너|manners|etiquette/i, 'manners', ['신발', '어른']],
  [/쓰레기|trash|garbage/i, 'manners', ['쓰레기']],
  [
    /전기|플러그|콘센트|전압|220|\bplug|outlet|voltage|electric/i,
    'manners',
    ['전기'],
  ],
  [/환급|면세|\btax\b|refund/i, 'shopping', ['세금 환급']],
  [
    /현금|카드\s*(결제|돼|되|가능)|결제|\bcash\b|credit\s*card|\bpay(ment)?\b/i,
    'shopping',
    ['카드'],
  ],
];

const CATEGORY_WORDS: [RegExp, ContentCategory][] = [
  [/맛집|음식|식당|먹을|밥집|카페|\bfood\b|restaurant|\beat|\bcafe/i, 'FOOD'],
  [
    /축제|행사|공연|전시|페스티벌|festival|\bevents?\b|exhibition|concert/i,
    'EVENT',
  ],
  [
    /여행|관광|명소|가\s*볼|갈\s*만|놀러|travel|\bplaces?\b|\bsights?\b|attraction|\bvisit/i,
    'PLACE',
  ],
];

const PERIOD_WORDS: [RegExp, string][] = [
  [/오늘|today/i, 'today'],
  [/주말|weekend/i, 'weekend'],
  [/이번\s*주|일주일|7일|this\s*week|7\s*days/i, 'week'],
  [/이번\s*달|이달|this\s*month/i, 'month'],
];

// 검색어로 보지 않는 말
const FILLER =
  /맛집|음식|식당|먹을|밥집|축제|행사|공연|전시|페스티벌|여행|관광|명소|가볼|갈만|놀러|오늘|주말|이번|일주일|7일|이달|알려|추천|찾아|보여|어디|있어|있나|있는|뭐|좋은|만한|근처|주변|정보|해줘|주세요|싶어|할만|^곳$|^좀$|^수$|^갈$|^볼$|^주$|^달$|^것$/;

const FILLER_EN =
  /^(an?|the|in|on|at|of|for|to|and|or|any|me|my|i|is|are|there|this|next|near|nearby|around|some|good|best|what|whats|where|which|when|how|can|do|you|show|find|tell|recommend|please|today|weekend|week|month|days?|food|restaurants?|eat|eating|cafes?|festivals?|events?|exhibitions?|concerts?|travel|places?|sights?|attractions?|visit|korea)$/i;

const PARTICLE = /(에서|에는|에|의|은|는|을|를|으로|로|도|요)$/;

export function parseQuestion(input: string, today: string): ChatQuery {
  const text = input.trim().slice(0, 100);
  if (!text) return { kind: 'unknown' };

  const guide = GUIDE_RULES.find(([pattern]) => pattern.test(text));
  if (guide) return { kind: 'guide', topicId: guide[1], terms: guide[2] };

  const lower = text.toLowerCase();
  const region =
    REGION_OPTIONS.find(
      (r) =>
        text.includes(r.label) ||
        lower.includes(r.key.toLowerCase()) ||
        // "전남광주"는 "전남"이나 "광주"만 말해도 찾는다.
        (r.label === '전남광주' &&
          /전남|광주|전라남|jeonnam|gwangju/i.test(text)),
    ) ?? null;
  const category = CATEGORY_WORDS.find(([p]) => p.test(text))?.[1] ?? null;
  const periodKey = PERIOD_WORDS.find(([p]) => p.test(text))?.[1];
  const period = quickPeriods(today).find((p) => p.key === periodKey) ?? null;

  const q =
    text
      .split(/[\s,.?!~]+/)
      .filter(
        (word) =>
          word &&
          !(
            region &&
            (word.includes(region.label) ||
              word.toLowerCase().includes(region.key.toLowerCase()) ||
              /전남|광주|전라남|jeonnam|gwangju/i.test(word))
          ),
      )
      .map((word) => (word.length > 2 ? word.replace(PARTICLE, '') : word))
      .find(
        (word) =>
          word.length >= 2 && !FILLER.test(word) && !FILLER_EN.test(word),
      ) ?? null;

  if (!region && !category && !period && !q) return { kind: 'unknown' };
  return { kind: 'search', category, region, period, q };
}
