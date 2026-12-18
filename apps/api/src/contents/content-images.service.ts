import { Injectable } from '@nestjs/common';
import { db } from '#prisma/db.js';
import { config } from '#config';
import { TourApiClient } from '../tourapi/tourapi.client.js';
import { parseKogl } from '../tourapi/tourapi.mapper.js';
import type { ContentImage } from './content.model.js';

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
  private readonly cache = new Map<
    number,
    { at: number; images: ContentImage[] }
  >();

  async images(id: number): Promise<ContentImage[]> {
    const row = await db.orm.public.Content.first({ id });
    if (!row || !row.isPublic) return [];
    const mainKogl = row.imageUrl ? await this.mainKogl(row) : null;
    const main: ContentImage[] = row.imageUrl
      ? [{ url: row.imageUrl, kogl: mainKogl }]
      : [];
    if (!this.client) return main;

    const cached = this.cache.get(id);
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.images;

    let extra: ContentImage[];
    try {
      const page = await this.client.request('detailImage2', {
        contentId: row.sourceId,
        imageYN: 'Y',
        numOfRows: MAX_IMAGES * 2,
        pageNo: 1,
      });
      extra = page.items
        .map((item) => ({
          url: item.originimgurl?.trim() ?? '',
          kogl: parseKogl(item.cpyrhtDivCd),
        }))
        .filter((image) => image.url.length > 0);
    } catch {
      // 한도 초과·네트워크 오류: 기억하지 않고 대표 이미지만 보여 준다.
      return main;
    }

    const seen = new Set(main.map((m) => baseName(m.url)));
    const images = [...main];
    for (const image of extra) {
      if (images.length >= MAX_IMAGES) break;
      if (seen.has(baseName(image.url))) continue;
      seen.add(baseName(image.url));
      images.push(image);
    }

    if (this.cache.size >= CACHE_MAX) {
      const oldest = this.cache.keys().next().value;
      if (oldest !== undefined) this.cache.delete(oldest);
    }
    this.cache.set(id, { at: Date.now(), images });
    return images;
  }

  // 대표 이미지의 공공누리 유형. DB에 있으면 그대로(0은 "유형 없음"), 아직 모르면 TourAPI(detailCommon2)에서
  // 한 번 알아내 DB에 적어 둔다. 실패하면 null로 두고 다음에 다시 시도한다.
  private async mainKogl(row: {
    id: number;
    sourceId: string;
    imageKogl: number | null;
  }): Promise<number | null> {
    if (row.imageKogl !== null) return row.imageKogl > 0 ? row.imageKogl : null;
    if (!this.client) return null;
    try {
      const page = await this.client.request('detailCommon2', {
        contentId: row.sourceId,
      });
      const kogl = parseKogl(page.items[0]?.cpyrhtDivCd);
      await db.orm.public.Content.where({ id: row.id }).update({
        imageKogl: kogl ?? 0,
      });
      return kogl;
    } catch {
      return null;
    }
  }
}
