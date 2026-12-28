import { Field, Int, ObjectType } from '@nestjs/graphql';

// 댓글에 공개되는 작성자 정보. 이메일 등 그 외 정보는 노출하지 않는다.
@ObjectType()
export class CommentAuthor {
  @Field(() => String)
  displayName: string;

  @Field(() => String, { nullable: true })
  pictureUrl: string | null;
}

@ObjectType()
export class Comment {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  body: string;

  // ISO 8601 (UTC)
  @Field(() => String)
  createdAt: string;

  @Field(() => CommentAuthor)
  author: CommentAuthor;

  // 요청한 사용자가 이 댓글을 삭제할 수 있는지 (본인 또는 관리자)
  @Field(() => Boolean)
  canDelete: boolean;

  // 요청한 사용자가 이 댓글을 수정할 수 있는지 (작성자 본인만)
  @Field(() => Boolean)
  canEdit: boolean;

  // 작성 뒤에 수정된 댓글인지("(edited)" 표시용)
  @Field(() => Boolean)
  edited: boolean;
}

@ObjectType()
export class CommentPage {
  @Field(() => [Comment])
  items: Comment[];

  @Field(() => Int)
  totalCount: number;

  @Field(() => Boolean)
  hasMore: boolean;
}

// 마이페이지의 "내 댓글": 어느 콘텐츠에 남겼는지 함께 준다.
@ObjectType()
export class MyComment {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  body: string;

  // ISO 8601 (UTC)
  @Field(() => String)
  createdAt: string;

  @Field(() => Int)
  contentId: number;

  // "EVENT" | "PLACE" (상세 주소를 만드는 데 쓴다)
  @Field(() => String)
  contentCategory: string;

  @Field(() => String)
  contentTitleKo: string;

  @Field(() => String, { nullable: true })
  contentTitleEn: string | null;
}

@ObjectType()
export class MyCommentPage {
  @Field(() => [MyComment])
  items: MyComment[];

  @Field(() => Int)
  totalCount: number;
}

// 메인의 리뷰 목록: 여러 콘텐츠의 최근 댓글. 로그인 없이 볼 수 있어 공개되는 정보만 담는다.
@ObjectType()
export class RecentComment {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  body: string;

  @Field(() => CommentAuthor)
  author: CommentAuthor;

  @Field(() => Int)
  contentId: number;

  // "EVENT" | "PLACE" | "FOOD"
  @Field(() => String)
  contentCategory: string;

  @Field(() => String)
  contentTitleKo: string;

  @Field(() => String, { nullable: true })
  contentTitleEn: string | null;
}
