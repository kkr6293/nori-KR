import {
  Field,
  Float,
  Int,
  ObjectType,
  registerEnumType,
} from '@nestjs/graphql';
import { EventStatusValue } from './event-status.js';

export enum ContentCategory {
  PLACE = 'place',
  EVENT = 'event',
  FOOD = 'food',
}

registerEnumType(ContentCategory, { name: 'ContentCategory' });
registerEnumType(EventStatusValue, { name: 'EventStatus' });

@ObjectType()
export class Content {
  @Field(() => Int)
  id: number;

  @Field(() => ContentCategory)
  category: ContentCategory;

  @Field(() => String)
  titleKo: string;

  @Field(() => String, { nullable: true })
  titleEn: string | null;

  @Field(() => String, { nullable: true })
  overviewKo: string | null;

  @Field(() => String, { nullable: true })
  overviewEn: string | null;

  @Field(() => String, { nullable: true })
  addressKo: string | null;

  // 공식 홈페이지 주소(http/https만). 없으면 null
  @Field(() => String, { nullable: true })
  homepage: string | null;

  // 이용 시간·요금·쉬는 날(국문 원문 글). 행사는 공연 시간·요금, 쉬는 날은 없다.
  @Field(() => String, { nullable: true })
  useTimeKo: string | null;

  @Field(() => String, { nullable: true })
  useFeeKo: string | null;

  @Field(() => String, { nullable: true })
  restDateKo: string | null;

  @Field(() => String, { nullable: true })
  addressEn: string | null;

  @Field(() => String, { nullable: true })
  regionKo: string | null;

  @Field(() => String, { nullable: true })
  regionEn: string | null;

  @Field(() => String, { nullable: true })
  imageUrl: string | null;

  @Field(() => Float, { nullable: true })
  latitude: number | null;

  @Field(() => Float, { nullable: true })
  longitude: number | null;

  // YYYY-MM-DD (KST 기준 달력 날짜). 여행지는 null
  @Field(() => String, { nullable: true })
  startDate: string | null;

  @Field(() => String, { nullable: true })
  endDate: string | null;

  // 행사만 값이 있다. 조회 시점의 KST 날짜로 계산한다.
  @Field(() => EventStatusValue, { nullable: true })
  status: EventStatusValue | null;
}

@ObjectType()
export class ContentPage {
  @Field(() => [Content])
  items: Content[];

  @Field(() => Int)
  totalCount: number;

  @Field(() => Boolean)
  hasMore: boolean;
}

// 지역(국문 시·도 이름)별 개수. 같은 지역의 다른 이름은 하나로 합쳐 정식 이름으로 준다.
@ObjectType()
export class RegionCount {
  @Field(() => String)
  region: string;

  @Field(() => Int)
  count: number;
}

// 상세 이미지 한 장: 주소와 공공누리 유형(1~4, 모르면 null)
@ObjectType()
export class ContentImage {
  @Field(() => String)
  url: string;

  @Field(() => Int, { nullable: true })
  kogl: number | null;
}

// 주변 갈 만한 곳 한 건: 여행지와 기준 장소에서의 직선거리(km)
@ObjectType()
export class NearbyContent {
  @Field(() => Content)
  content: Content;

  @Field(() => Float)
  distanceKm: number;
}
