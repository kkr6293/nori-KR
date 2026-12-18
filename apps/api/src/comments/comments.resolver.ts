import { Inject } from '@nestjs/common';
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from '../auth/auth.service.js';
import { Comment, CommentPage } from './comment.model.js';
import { CommentsService } from './comments.service.js';

type GqlContext = {
  req?: { headers?: Record<string, string | string[] | undefined> };
};

@Resolver()
export class CommentsResolver {
  constructor(
    @Inject(CommentsService) private readonly comments: CommentsService,
    @Inject(AuthService) private readonly auth: AuthService,
  ) {}

  @Query(() => CommentPage, { name: 'comments' })
  async list(
    @Args('contentId', { type: () => Int }) contentId: number,
    @Args('limit', { type: () => Int, nullable: true })
    limit: number | undefined,
    @Args('offset', { type: () => Int, nullable: true })
    offset: number | undefined,
    @Context() ctx: GqlContext,
  ): Promise<CommentPage> {
    const viewer = await this.auth.resolveViewer(ctx.req);
    return this.comments.list(contentId, limit, offset, viewer);
  }

  @Mutation(() => Comment)
  async createComment(
    @Args('contentId', { type: () => Int }) contentId: number,
    @Args('body', { type: () => String }) body: string,
    @Context() ctx: GqlContext,
  ): Promise<Comment> {
    const viewer = await this.auth.requireViewer(ctx.req);
    return this.comments.create(contentId, body, viewer);
  }

  @Mutation(() => Comment)
  async updateComment(
    @Args('id', { type: () => Int }) id: number,
    @Args('body', { type: () => String }) body: string,
    @Context() ctx: GqlContext,
  ): Promise<Comment> {
    const viewer = await this.auth.requireViewer(ctx.req);
    return this.comments.update(id, body, viewer);
  }

  @Mutation(() => Boolean)
  async deleteComment(
    @Args('id', { type: () => Int }) id: number,
    @Context() ctx: GqlContext,
  ): Promise<boolean> {
    const viewer = await this.auth.requireViewer(ctx.req);
    return this.comments.remove(id, viewer);
  }
}
