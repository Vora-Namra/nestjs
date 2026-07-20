import { Module } from '@nestjs/common';
import { LinksModule } from '../links/links.module.js';
import { TagsController } from './tags.controller.js';
import { TagsRepository } from './tags.repository.js';
import { TagsService } from './tags.service.js';

@Module({
  imports: [LinksModule], // needed because TagsService injects LinksRepository
  controllers: [TagsController],
  providers: [TagsService, TagsRepository],
})
export class TagsModule {}
