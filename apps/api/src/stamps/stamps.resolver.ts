import { Inject } from '@nestjs/common';
import {
  Args,
  Context,
  Float,
  Int,
  Mutation,
  Query,
  Resolver,
} from '@nestjs/graphql';
import { AuthService } from '../auth/auth.service.js';
import { Stamp } from './stamp.model.js';
import { StampsService } from './stamps.service.js';

type GqlContext = {
  req?: { headers?: Record<string, string | string[] | undefined> };
};

@Resolver()
export class StampsResolver {
  constructor(
    @Inject(StampsService) private readonly stamps: StampsService,
    @Inject(AuthService) private readonly auth: AuthService,
  ) {}

  @Query(() => [Stamp])
  async myStamps(
    @Args('contentId', { type: () => Int, nullable: true })
    contentId: number | undefined,
    @Context() ctx: GqlContext,
  ): Promise<Stamp[]> {
    const viewer = await this.auth.requireViewer(ctx.req);
    return this.stamps.listMine(viewer, contentId);
  }

  @Mutation(() => Stamp)
  async collectStamp(
    @Args('contentId', { type: () => Int }) contentId: number,
    @Args('latitude', { type: () => Float, nullable: true })
    latitude: number | null | undefined,
    @Args('longitude', { type: () => Float, nullable: true })
    longitude: number | null | undefined,
    @Context() ctx: GqlContext,
  ): Promise<Stamp> {
    const viewer = await this.auth.requireViewer(ctx.req);
    const here =
      typeof latitude === 'number' && typeof longitude === 'number'
        ? { latitude, longitude }
        : null;
    return this.stamps.collect(contentId, here, viewer);
  }
}
