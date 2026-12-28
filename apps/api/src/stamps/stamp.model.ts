import { Field, Int, ObjectType } from '@nestjs/graphql';
import { ContentCategory } from '../contents/content.model.js';

@ObjectType()
export class Stamp {
  @Field(() => Int)
  contentId!: number;

  @Field(() => ContentCategory)
  category!: ContentCategory;

  @Field(() => String)
  titleKo!: string;

  @Field(() => String, { nullable: true })
  titleEn!: string | null;

  @Field(() => String, { nullable: true })
  regionKo!: string | null;

  // 콘텐츠가 비공개가 되면 false(도장은 남기고 상세 링크만 없앤다)
  @Field(() => Boolean)
  isPublic!: boolean;

  @Field(() => String)
  createdAt!: string;
}
