import { Module } from '@nestjs/common';
import { LinksService } from './links.service.js';
import { LinksRepository } from './links.repository.js';
import { LinkBelongsToWorkspaceGuard } from './guard/link-belongs-to-workspace.guard.js';
import { LinksController } from './links.controller.js';

@Module({
  controllers: [LinksController],
  providers: [LinksService, LinksRepository, LinkBelongsToWorkspaceGuard],
  exports: [LinksRepository], // Chunk 6's redirect module needs this
})
export class LinksModule {}
