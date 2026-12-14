import { Injectable } from '@nestjs/common';
import { and, or } from '@prisma/orm-postgres/orm-client';
import { db } from '#prisma/db.js';
import type { Content, ContentPage } from './content.model.js';
import { ContentCategory } from './content.model.js';
import { EventStatusValue, eventStatus, kstToday } from './event-status.js';
import { clampPaging, toLikePattern } from './query-utils.js';

export type ListContentsInput = {
  category: ContentCategory;
  q?: string | null;
  status?: EventStatusValue | null;
  limit?: number | null;
  offset?: number | null;
};

// DB 행. GraphQL 타입과 달리 category는 DB 문자열 값이다.
type Row = Omit<Content, 'status' | 'category'> & {
  category: 'event' | 'place';
};

@Injectable()
export class ContentsService {
  async list(input: ListContentsInput): Promise<ContentPage> {
    const { limit, offset } = clampPaging(input.limit, input.offset);
    const q = input.q?.trim() ? toLikePattern(input.q.trim()) : null;
    const today = kstToday();

    return input.category === ContentCategory.EVENT
      ? this.listEvents(q, input.status ?? null, today, limit, offset)
      : this.listPlaces(q, today, limit, offset);
  }

  async detail(id: number): Promise<Content | null> {
    const row = await db.orm.public.Content.first({ id });
    // 비공개(TourAPI에서 사라진) 콘텐츠는 없는 것으로 취급한다.
    if (!row || !row.isPublic) return null;
    return this.toContent(row, kstToday());
  }

  // 행사: 진행 중 우선, 그다음 시작일이 가까운 순.
  // 진행 중인 행사는 시작일이 오늘 이전, 예정 행사는 오늘 이후이므로 시작일 오름차순이면 이 순서가 된다.
  // status를 지정하지 않으면 종료된 행사는 제외한다. (종료 행사 노출 정책은 팀 확정 전)
  private async listEvents(
    q: string | null,
    status: EventStatusValue | null,
    today: string,
    limit: number,
    offset: number,
  ): Promise<ContentPage> {
    const base = db.orm.public.Content.where((c) => {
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
      // 종료일이 없으면 시작일 하루만 진행한다.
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

  // 여행지: 이미지가 있는 항목 우선, 그다음 최근 수정순.
  // "이미지 유무"는 정렬식으로 쓸 수 없어서, 이미지 있는 쪽 → 없는 쪽 순서로 두 구간을 이어 붙인다.
  private async listPlaces(
    q: string | null,
    today: string,
    limit: number,
    offset: number,
  ): Promise<ContentPage> {
    const base = db.orm.public.Content.where((c) => {
      const parts = [c.category.eq('place'), c.isPublic.eq(true)];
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
      return and(...parts);
    });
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
          : ContentCategory.PLACE,
      titleKo: row.titleKo,
      titleEn: row.titleEn,
      overviewKo: row.overviewKo,
      overviewEn: row.overviewEn,
      addressKo: row.addressKo,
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
