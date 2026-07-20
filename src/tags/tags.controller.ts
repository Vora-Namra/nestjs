import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import * as currentUserDecorator from '../common/decorators/current-user.decorator.js';
import { AttachTagDto } from './dto/attach-tag.dto.js';
import { CreateTagDto } from './dto/create-tag.dto.js';
import { TagsService } from './tags.service.js';

@Controller('tags')
export class TagsController {
  constructor(private tagsService: TagsService) {}

  // POST /api/tags
  @Post()
  createTag(
    @Body() dto: CreateTagDto,
    @currentUserDecorator.CurrentUser()
    user: currentUserDecorator.CurrentUserPayload,
  ) {
    return this.tagsService.createTag(user.workspaceId, dto.name);
  }

  // GET /api/tags
  @Get()
  listTags(
    @currentUserDecorator.CurrentUser()
    user: currentUserDecorator.CurrentUserPayload,
  ) {
    return this.tagsService.listForWorkspace(user.workspaceId);
  }

  // POST /api/tags/attach   { "linkId": "...", "tagId": "..." }
  @Post('attach')
  attachTag(
    @Body() dto: AttachTagDto,
    @currentUserDecorator.CurrentUser()
    user: currentUserDecorator.CurrentUserPayload,
  ) {
    return this.tagsService.attachTagToLink(
      dto.linkId,
      dto.tagId,
      user.workspaceId,
    );
  }

  // DELETE /api/tags/:tagId/link/:linkId
  @Delete(':tagId/link/:linkId')
  removeTag(@Param('tagId') tagId: string, @Param('linkId') linkId: string) {
    return this.tagsService.removeTagFromLink(linkId, tagId);
  }

  // GET /api/tags/link/:linkId  -> all tags on one specific link
  @Get('link/:linkId')
  getTagsForLink(@Param('linkId') linkId: string) {
    return this.tagsService.getTagsForLink(linkId);
  }
}
