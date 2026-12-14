import { Inject } from '@nestjs/common';
import { Args, Int, Query, Resolver } from '@nestjs/graphql';
import { Content, ContentCategory, ContentPage } from './content.model.js';
import { ContentsService } from './contents.service.js';
import { EventStatusValue } from './event-status.js';

@Resolver()
export class ContentsResolver {
  constructor(
    @Inject(ContentsService) private readonly contents: ContentsService,
  ) {}

  // 여행지·행사 목록. "더 보기"는 offset을 items.length만큼 늘려 이어서 요청한다.
  @Query(() => ContentPage, { name: 'contents' })
  list(
    @Args('category', { type: () => ContentCategory })
    category: ContentCategory,
    @Args('q', { type: () => String, nullable: true }) q?: string,
    @Args('status', { type: () => EventStatusValue, nullable: true })
    status?: EventStatusValue,
    @Args('limit', { type: () => Int, nullable: true }) limit?: number,
    @Args('offset', { type: () => Int, nullable: true }) offset?: number,
  ): Promise<ContentPage> {
    return this.contents.list({ category, q, status, limit, offset });
  }

  @Query(() => Content, { nullable: true })
  content(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<Content | null> {
    return this.contents.detail(id);
  }
}
