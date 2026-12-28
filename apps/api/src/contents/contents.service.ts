import { BadRequestException, Injectable } from '@nestjs/common';
import { and, or } from '@prisma/orm-postgres/orm-client';
import { db } from '#prisma/db.js';
import type {
  Content,
  ContentPage,
  NearbyContent,
  RegionCount,
} from './content.model.js';
import { ContentCategory } from './content.model.js';
import { EventStatusValue, eventStatus, kstToday } from './event-status.js';
import {
  expandRegions,
  mergeRegionCounts,
  parseDateFilter,
} from './filters.js';
import {
  NEARBY_DEFAULT_LIMIT,
  NEARBY_MAX_LIMIT,
  NEARBY_RADIUS_KM,
  boundingBox,
  distanceKm,
} from './geo.js';
import { clampPaging, toLikePattern } from './query-utils.js';

export type ListContentsInput = {
  category: ContentCategory;
  q?: string | null;
  status?: EventStatusValue | null;
  // 국문 시·도 이름 목록(하나라도 맞으면 포함)
  regions?: string[] | null;
  // 기간(YYYY-MM-DD). 행사만: 이 기간과 하루라도 겹치는 행사
  from?: string | null;
  to?: string | null;
  limit?: number | null;
  offset?: number | null;
};

// DB 행. GraphQL 타입과 달리 category는 DB 문자열 값이다.
type Row = Omit<Content, 'status' | 'category'> & {
  category: 'event' | 'place' | 'food';
};

// 상시 있는 장소(여행지·맛집)의 DB 값
const spotCategory = (category: ContentCategory) =>
  category === ContentCategory.FOOD ? 'food' : 'place';

@Injectable()
export class ContentsService {
  async list(input: ListContentsInput): Promise<ContentPage> {
    const { limit, offset } = clampPaging(input.limit, input.offset);
    const q = input.q?.trim() ? toLikePattern(input.q.trim()) : null;
    const today = kstToday();
    const regions = expandRegions(input.regions);

    if (input.category === ContentCategory.EVENT) {
      const from = parseDateFilter(input.from, 'from');
      const to = parseDateFilter(input.to, 'to');
      if (from && to && from > to) {
        throw new BadRequestException('from must not be after to');
      }
      return this.listEvents(
        q,
        input.status ?? null,
        regions,
        { from, to },
        today,
        limit,
        offset,
      );
    }
    return this.listPlaces(
      spotCategory(input.category),
      q,
      regions,
      today,
      limit,
      offset,
    );
  }

  // 지역별 개수(필터 패널용). 지역 조건만 빼고 나머지(검색어·상태·기간)는 목록과 같다.
  async regionCounts(
    input: Omit<ListContentsInput, 'regions' | 'limit' | 'offset'>,
  ): Promise<RegionCount[]> {
    const q = input.q?.trim() ? toLikePattern(input.q.trim()) : null;
    let base;
    if (input.category === ContentCategory.EVENT) {
      const from = parseDateFilter(input.from, 'from');
      const to = parseDateFilter(input.to, 'to');
      if (from && to && from > to) {
        throw new BadRequestException('from must not be after to');
      }
      base = this.eventBase(
        q,
        input.status ?? null,
        [],
        { from, to },
        kstToday(),
      );
    } else {
      base = this.placeBase(spotCategory(input.category), q, []);
    }
    const rows = await base
      .groupBy('regionKo')
      .aggregate((a) => ({ count: a.count() }));
    return mergeRegionCounts(
      rows.map((r) => ({ region: r.regionKo, count: r.count })),
    );
  }

  async detail(id: number): Promise<Content | null> {
    const row = await db.orm.public.Content.first({ id });
    // 비공개(TourAPI에서 사라진) 콘텐츠는 없는 것으로 취급한다.
    if (!row || !row.isPublic) return null;
    return this.toContent(row, kstToday());
  }

  // 기준 콘텐츠에서 반경 안의 공개 여행지를 가까운 순으로. 좌표가 없으면 빈 목록.
  async nearby(id: number, limit?: number | null): Promise<NearbyContent[]> {
    const origin = await db.orm.public.Content.first({ id });
    if (!origin?.isPublic) return [];
    const { latitude, longitude } = origin;
    if (latitude === null || longitude === null) return [];

    const center = { latitude, longitude };
    const box = boundingBox(center, NEARBY_RADIUS_KM);
    const rows = await db.orm.public.Content.where((c) =>
      and(
        c.category.eq('place'),
        c.isPublic.eq(true),
        c.latitude.gte(box.minLat),
        c.latitude.lte(box.maxLat),
        c.longitude.gte(box.minLng),
        c.longitude.lte(box.maxLng),
      ),
    ).all();

    const today = kstToday();
    const size = Math.min(
      Math.max(limit ?? NEARBY_DEFAULT_LIMIT, 1),
      NEARBY_MAX_LIMIT,
    );
    return rows
      .flatMap((row) => {
        if (row.id === id) return [];
        if (row.latitude === null || row.longitude === null) return [];
        const distance = distanceKm(center, {
          latitude: row.latitude,
          longitude: row.longitude,
        });
        return distance <= NEARBY_RADIUS_KM ? [{ row, distance }] : [];
      })
      .sort((a, b) => a.distance - b.distance || a.row.id - b.row.id)
      .slice(0, size)
      .map(({ row, distance }) => ({
        content: this.toContent(row, today),
        distanceKm: distance,
      }));
  }

  // TourAPI에서 사라져 비공개가 된 콘텐츠인지. 상세 화면이 "없는 ID(404)"와 "사라진 콘텐츠 안내"를 구분하는 데 쓴다.
  // 다른 카테고리의 주소로 열면 안내하지 않는다(일반 404).
  async isRemoved(id: number, category: ContentCategory): Promise<boolean> {
    const row = await db.orm.public.Content.first({ id });
    if (!row || row.isPublic) return false;
    return (
      row.category ===
      (category === ContentCategory.EVENT ? 'event' : spotCategory(category))
    );
  }

  // 행사 조건(검색어·상태·지역·기간)을 건 컬렉션. 목록과 지역별 개수가 같은 조건을 쓴다.
  private eventBase(
    q: string | null,
    status: EventStatusValue | null,
    regions: string[],
    period: { from: string | null; to: string | null },
    today: string,
  ) {
    return db.orm.public.Content.where((c) => {
      const parts = [c.category.eq('event'), c.isPublic.eq(true)];
      if (q) {
        parts.push(
          or(
            c.titleKo.ilike(q),
            c.titleEn.ilike(q),
            c.regionKo.ilike(q),
            c.regionEn.ilike(q),
          ),
        );
      }
      if (regions.length > 0) {
        parts.push(or(...regions.map((r) => c.regionKo.eq(r))));
      }
      // 기간: 하루라도 겹치는 행사. 종료일이 없으면 시작일 하루만 진행한다.
      if (period.to) parts.push(c.startDate.lte(period.to));
      if (period.from) {
        parts.push(
          or(
            c.endDate.gte(period.from),
            and(c.endDate.isNull(), c.startDate.gte(period.from)),
          ),
        );
      }
      const notEnded = or(
        c.endDate.gte(today),
        and(c.endDate.isNull(), c.startDate.gte(today)),
      );
      if (status === EventStatusValue.UPCOMING) {
        parts.push(c.startDate.gt(today));
      } else if (status === EventStatusValue.ONGOING) {
        parts.push(c.startDate.lte(today), notEnded);
      } else if (status === EventStatusValue.ENDED) {
        parts.push(
          or(
            c.endDate.lt(today),
            and(c.endDate.isNull(), c.startDate.lt(today)),
          ),
        );
      } else {
        parts.push(notEnded);
      }
      return and(...parts);
    });
  }

  // 행사: 진행 중 우선, 그다음 시작일이 가까운 순.
  // 진행 중인 행사는 시작일이 오늘 이전, 예정 행사는 오늘 이후이므로 시작일 오름차순이면 이 순서가 된다.
  // status를 지정하지 않으면 종료된 행사는 제외한다. (종료 행사 노출 정책은 팀 확정 전)
  private async listEvents(
    q: string | null,
    status: EventStatusValue | null,
    regions: string[],
    period: { from: string | null; to: string | null },
    today: string,
    limit: number,
    offset: number,
  ): Promise<ContentPage> {
    const base = this.eventBase(q, status, regions, period, today);

    const ended = status === EventStatusValue.ENDED;
    const [{ total }, rows] = await Promise.all([
      base.aggregate((a) => ({ total: a.count() })),
      base
        .orderBy([
          (c) => (ended ? c.startDate.desc() : c.startDate.asc()),
          (c) => (ended ? c.id.desc() : c.id.asc()),
        ])
        .limit(limit)
        .offset(offset)
        .all(),
    ]);

    return this.toPage(rows, total, offset, today);
  }

  private placeBase(
    category: 'place' | 'food',
    q: string | null,
    regions: string[],
  ) {
    return db.orm.public.Content.where((c) => {
      const parts = [c.category.eq(category), c.isPublic.eq(true)];
      if (q) {
        parts.push(
          or(
            c.titleKo.ilike(q),
            c.titleEn.ilike(q),
            c.regionKo.ilike(q),
            c.regionEn.ilike(q),
          ),
        );
      }
      if (regions.length > 0) {
        parts.push(or(...regions.map((r) => c.regionKo.eq(r))));
      }
      return and(...parts);
    });
  }

  // 여행지: 이미지가 있는 항목 우선, 그다음 최근 수정순.
  // "이미지 유무"는 정렬식으로 쓸 수 없어서, 이미지 있는 쪽 → 없는 쪽 순서로 두 구간을 이어 붙인다.
  private async listPlaces(
    category: 'place' | 'food',
    q: string | null,
    regions: string[],
    today: string,
    limit: number,
    offset: number,
  ): Promise<ContentPage> {
    const base = this.placeBase(category, q, regions);
    const withImage = base.where((c) => c.imageUrl.isNotNull());
    const withoutImage = base.where((c) => c.imageUrl.isNull());

    const [{ total: imageCount }, { total: noImageCount }] = await Promise.all([
      withImage.aggregate((a) => ({ total: a.count() })),
      withoutImage.aggregate((a) => ({ total: a.count() })),
    ]);

    const rows: Row[] = [];
    const fromImage = Math.max(Math.min(limit, imageCount - offset), 0);
    if (fromImage > 0) {
      rows.push(...(await this.fetchPlaces(withImage, offset, fromImage)));
    }
    const rest = limit - fromImage;
    if (rest > 0) {
      const noImageOffset = Math.max(offset - imageCount, 0);
      rows.push(...(await this.fetchPlaces(withoutImage, noImageOffset, rest)));
    }

    return this.toPage(rows, imageCount + noImageCount, offset, today);
  }

  private fetchPlaces(
    collection: typeof db.orm.public.Content,
    offset: number,
    limit: number,
  ) {
    return collection
      .orderBy([
        (c) => c.sourceModifiedAt.desc({ nulls: 'last' }),
        (c) => c.id.desc(),
      ])
      .limit(limit)
      .offset(offset)
      .all();
  }

  private toPage(
    rows: Row[],
    total: number,
    offset: number,
    today: string,
  ): ContentPage {
    const items = rows.map((row) => this.toContent(row, today));
    return {
      items,
      totalCount: total,
      hasMore: offset + items.length < total,
    };
  }

  private toContent(row: Row, today: string): Content {
    return {
      id: row.id,
      category:
        row.category === 'event'
          ? ContentCategory.EVENT
          : row.category === 'food'
            ? ContentCategory.FOOD
            : ContentCategory.PLACE,
      titleKo: row.titleKo,
      titleEn: row.titleEn,
      overviewKo: row.overviewKo,
      overviewEn: row.overviewEn,
      addressKo: row.addressKo,
      homepage: row.homepage,
      useTimeKo: row.useTimeKo,
      useFeeKo: row.useFeeKo,
      restDateKo: row.restDateKo,
      addressEn: row.addressEn,
      regionKo: row.regionKo,
      regionEn: row.regionEn,
      imageUrl: row.imageUrl,
      latitude: row.latitude,
      longitude: row.longitude,
      startDate: row.startDate,
      endDate: row.endDate,
      status:
        row.category === 'event'
          ? eventStatus(row.startDate, row.endDate, today)
          : null,
    };
  }
}
