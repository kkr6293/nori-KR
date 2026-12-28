import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { db } from '#prisma/db.js';
import type { Viewer } from '../auth/auth.service.js';
import { ContentCategory } from '../contents/content.model.js';
import { eventStatus, kstToday } from '../contents/event-status.js';
import type { Point } from '../contents/geo.js';
import { stampRefusal } from './stamp-rules.js';
import type { Stamp } from './stamp.model.js';

const CATEGORY = {
  event: ContentCategory.EVENT,
  place: ContentCategory.PLACE,
  food: ContentCategory.FOOD,
} as const;

@Injectable()
export class StampsService {
  // 본인의 도장(최신순). contentId를 주면 그 콘텐츠의 것만.
  async listMine(viewer: Viewer, contentId?: number | null): Promise<Stamp[]> {
    const rows = await db.orm.public.Stamp.where(
      contentId ? { userId: viewer.id, contentId } : { userId: viewer.id },
    )
      .include('content')
      .orderBy([(s) => s.createdAt.desc(), (s) => s.id.desc()])
      .all();
    return rows.flatMap((row) =>
      row.content ? [this.toStamp(row.createdAt, row.content)] : [],
    );
  }

  // 도장을 준다. STAMP_LOCATION_CHECK가 켜져 있으면 현재 위치로 방문을 확인한다. 좌표는 확인에만 쓰고 저장하거나 기록하지 않는다.
  async collect(
    contentId: number,
    here: Point | null,
    viewer: Viewer,
  ): Promise<Stamp> {
    const content = await db.orm.public.Content.first({ id: contentId });
    if (!content?.isPublic) {
      throw new NotFoundException('콘텐츠를 찾을 수 없습니다.');
    }
    const existing = await db.orm.public.Stamp.first({
      userId: viewer.id,
      contentId,
    });
    if (existing) return this.toStamp(existing.createdAt, content);

    const { latitude, longitude } = content;
    const refusal = stampRefusal({
      here,
      place:
        latitude !== null && longitude !== null
          ? { latitude, longitude }
          : null,
      eventStatus:
        content.category === 'event'
          ? eventStatus(content.startDate, content.endDate, kstToday())
          : null,
    });
    if (refusal) throw new BadRequestException(refusal);

    const created = await db.orm.public.Stamp.create({
      userId: viewer.id,
      contentId,
    });
    return this.toStamp(created.createdAt, content);
  }

  private toStamp(
    createdAt: Date,
    content: {
      id: number;
      category: 'event' | 'place' | 'food';
      titleKo: string;
      titleEn: string | null;
      regionKo: string | null;
      isPublic: boolean;
    },
  ): Stamp {
    return {
      contentId: content.id,
      category: CATEGORY[content.category],
      titleKo: content.titleKo,
      titleEn: content.titleEn,
      regionKo: content.regionKo,
      isPublic: content.isPublic,
      createdAt: createdAt.toISOString(),
    };
  }
}
