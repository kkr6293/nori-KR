import { Injectable } from '@nestjs/common';
import { db } from '#prisma/db.js';
import { config } from '#config';
import { TourApiClient } from '../tourapi/tourapi.client.js';

const MAX_IMAGES = 10;
// 같은 콘텐츠를 다시 볼 때 TourAPI(하루 1,000회 한도)를 또 부르지 않도록 잠시 기억해 둔다.
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const CACHE_MAX = 500;

// 파일 이름 기준으로 같은 사진인지 본다(대표 이미지가 추가 이미지에도 들어 있는 경우가 많다).
const baseName = (url: string) => url.split('/').pop()?.split('?')[0] ?? url;

// 상세 화면용 이미지 목록. 대표 이미지(DB)가 맨 앞이고, 뒤에 TourAPI 이미지 조회(detailImage2)의 추가 이미지가 이어진다.
// 수집(sync)과 달리 상세를 열 때만 한 번 부르고 결과를 기억한다. 실패하면 대표 이미지만 돌려준다.
@Injectable()
export class ContentImagesService {
  private readonly client = config.TOURAPI_KEY
    ? new TourApiClient(config.TOURAPI_KEY, 100)
    : null;
  private readonly cache = new Map<number, { at: number; urls: string[] }>();

  async images(id: number): Promise<string[]> {
    const row = await db.orm.public.Content.first({ id });
    if (!row || !row.isPublic) return [];
    const main = row.imageUrl ? [row.imageUrl] : [];
    if (!this.client) return main;

    const cached = this.cache.get(id);
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.urls;

    let extra: string[];
    try {
      const page = await this.client.request('detailImage2', {
        contentId: row.sourceId,
        imageYN: 'Y',
        numOfRows: MAX_IMAGES * 2,
        pageNo: 1,
      });
      extra = page.items
        .map((item) => item.originimgurl?.trim() ?? '')
        .filter((url) => url.length > 0);
    } catch {
      // 한도 초과·네트워크 오류: 기억하지 않고 대표 이미지만 보여 준다.
      return main;
    }

    const seen = new Set(main.map(baseName));
    const urls = [...main];
    for (const url of extra) {
      if (urls.length >= MAX_IMAGES) break;
      if (seen.has(baseName(url))) continue;
      seen.add(baseName(url));
      urls.push(url);
    }

    if (this.cache.size >= CACHE_MAX) {
      const oldest = this.cache.keys().next().value;
      if (oldest !== undefined) this.cache.delete(oldest);
    }
    this.cache.set(id, { at: Date.now(), urls });
    return urls;
  }
}
