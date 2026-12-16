import { Inject } from '@nestjs/common';
import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService, type Viewer } from './auth.service.js';
import { LoginResult, Me } from './auth.model.js';

type GqlContext = {
  req?: { headers?: Record<string, string | string[] | undefined> };
};

const toMe = (viewer: Viewer, renewedToken: string | null = null): Me => ({
  id: viewer.id,
  displayName: viewer.displayName,
  pictureUrl: viewer.pictureUrl,
  isAdmin: viewer.role === 'admin',
  renewedToken,
});

@Resolver()
export class AuthResolver {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  // 비로그인이면 null
  @Query(() => Me, { nullable: true })
  async me(@Context() ctx: GqlContext): Promise<Me | null> {
    const session = await this.auth.resolveSession(ctx.req);
    if (session) return toMe(session.viewer, session.renewedToken);
    const viewer = await this.auth.resolveViewer(ctx.req); // 개발용 헤더
    return viewer ? toMe(viewer) : null;
  }

  @Mutation(() => LoginResult)
  async loginWithGoogle(
    @Args('code', { type: () => String }) code: string,
    @Args('redirectUri', { type: () => String }) redirectUri: string,
  ): Promise<LoginResult> {
    const { token, viewer } = await this.auth.loginWithGoogle(
      code,
      redirectUri,
    );
    return { token, me: toMe(viewer) };
  }

  @Mutation(() => Boolean)
  async deleteAccount(@Context() ctx: GqlContext): Promise<boolean> {
    const viewer = await this.auth.requireViewer(ctx.req);
    return this.auth.deleteAccount(viewer);
  }
}
