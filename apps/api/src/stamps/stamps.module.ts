import { Module } from '@nestjs/common';
import { StampsResolver } from './stamps.resolver.js';
import { StampsService } from './stamps.service.js';

@Module({
  providers: [StampsService, StampsResolver],
})
export class StampsModule {}
