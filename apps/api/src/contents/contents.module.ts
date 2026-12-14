import { Module } from '@nestjs/common';
import { ContentsResolver } from './contents.resolver.js';
import { ContentsService } from './contents.service.js';

@Module({
  providers: [ContentsService, ContentsResolver],
})
export class ContentsModule {}
