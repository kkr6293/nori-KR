import { Module } from '@nestjs/common';
import { ContentImagesService } from './content-images.service.js';
import { ContentsResolver } from './contents.resolver.js';
import { ContentsService } from './contents.service.js';

@Module({
  providers: [ContentsService, ContentImagesService, ContentsResolver],
})
export class ContentsModule {}
