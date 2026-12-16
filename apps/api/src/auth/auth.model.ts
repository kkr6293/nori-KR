import { Field, Int, ObjectType } from '@nestjs/graphql';

// 로그인한 본인 정보. 화면 표시에 필요한 것만 준다(이메일은 노출하지 않는다).
@ObjectType()
export class Me {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  displayName: string;

  @Field(() => String, { nullable: true })
  pictureUrl: string | null;

  @Field(() => Boolean)
  isAdmin: boolean;

  // 토큰을 갱신할 때가 됐으면 새 토큰. 클라이언트(웹 서버)가 쿠키를 바꿔 30일을 이어 준다.
  @Field(() => String, { nullable: true })
  renewedToken: string | null;
}

@ObjectType()
export class LoginResult {
  @Field(() => String)
  token: string;

  @Field(() => Me)
  me: Me;
}
