import { Inject } from '@nestjs/common';
import { Args, Int, Query, Resolver } from '@nestjs/graphql';
import {
  Content,
  ContentCategory,
  ContentImage,
  ContentPage,
  NearbyContent,
  RegionCount,
} from './content.model.js';
import { ContentImagesService } from './content-images.service.js';
import { ContentsService } from './contents.service.js';
import { EventStatusValue } from './event-status.js';

@Resolver()
export class ContentsResolver {
  constructor(
    @Inject(ContentsService) private readonly contents: ContentsService,
    @Inject(ContentImagesService)
    private readonly images: ContentImagesService,
  ) {}

  // 여행지·행사 목록. "더 보기"는 offset을 items.length만큼 늘려 이어서 요청한다.
  @Query(() => ContentPage, { name: 'contents' })
  list(
    @Args('category', { type: () => ContentCategory })
    category: ContentCategory,
    @Args('q', { type: () => String, nullable: true }) q?: string,
    @Args('status', { type: () => EventStatusValue, nullable: true })
    status?: EventStatusValue,
    @Args('regions', { type: () => [String], nullable: true })
    regions?: string[],
    @Args('from', { type: () => String, nullable: true }) from?: string,
    @Args('to', { type: () => String, nullable: true }) to?: string,
    @Args('limit', { type: () => Int, nullable: true }) limit?: number,
    @Args('offset', { type: () => Int, nullable: true }) offset?: number,
  ): Promise<ContentPage> {
    return this.contents.list({
      category,
      q,
      status,
      regions,
      from,
      to,
      limit,
      offset,
    });
  }

  // 지역별 개수. 지역 조건을 뺀 나머지 조건(검색어·상태·기간)은 contents와 같다.
  @Query(() => [RegionCount], { name: 'contentRegionCounts' })
  regionCounts(
    @Args('category', { type: () => ContentCategory })
    category: ContentCategory,
    @Args('q', { type: () => String, nullable: true }) q?: string,
    @Args('status', { type: () => EventStatusValue, nullable: true })
    status?: EventStatusValue,
    @Args('from', { type: () => String, nullable: true }) from?: string,
    @Args('to', { type: () => String, nullable: true }) to?: string,
  ): Promise<RegionCount[]> {
    return this.contents.regionCounts({ category, q, status, from, to });
  }

  @Query(() => Content, { nullable: true })
  content(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<Content | null> {
    return this.contents.detail(id);
  }

  // 이 콘텐츠에서 가까운 여행지(반경 10km, 가까운 순).
  @Query(() => [NearbyContent])
  nearbyContents(
    @Args('id', { type: () => Int }) id: number,
    @Args('limit', { type: () => Int, nullable: true }) limit?: number,
  ): Promise<NearbyContent[]> {
    return this.contents.nearby(id, limit);
  }

  // 비공개(TourAPI에서 사라진) 콘텐츠인지. 없는 ID나 다른 카테고리의 ID는 false.
  @Query(() => Boolean, { name: 'contentRemoved' })
  contentRemoved(
    @Args('id', { type: () => Int }) id: number,
    @Args('category', { type: () => ContentCategory })
    category: ContentCategory,
  ): Promise<boolean> {
    return this.contents.isRemoved(id, category);
  }

  // 상세 화면의 이미지 목록(대표 이미지가 맨 앞). 추가 이미지는 TourAPI에서 가져오며 실패하면 대표 이미지만 준다. 이미지마다 공공누리 유형(kogl)이 붙는다.
  @Query(() => [ContentImage], { name: 'contentImages' })
  contentImages(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<ContentImage[]> {
    return this.images.images(id);
  }
}
