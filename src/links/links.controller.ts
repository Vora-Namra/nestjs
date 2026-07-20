import { Body, Controller, Get, Post } from '@nestjs/common';
import * as currentUserDecorator from '../common/decorators/current-user.decorator.js';
import { CreateLinkDto } from './dto/create-link.dto.js';
import { LinksService } from './links.service.js';
import { DestinationUrlPipe } from './pipes/destination-url.pipe.js';
import { SlugSanitizerPipe } from './pipes/slug-sanitizer.pipe.js';

@Controller('links')
export class LinksController {
  constructor(private linksService: LinksService) {}

  // POST /api/links
  @Post()
  async createLink(
    @Body() dto: CreateLinkDto,
    @Body('slug', SlugSanitizerPipe) cleanSlug: string,
    @Body('destinationUrl', DestinationUrlPipe) cleanUrl: string,
    @currentUserDecorator.CurrentUser()
    user: currentUserDecorator.CurrentUserPayload,
  ) {
    return this.linksService.createLink(
      user.workspaceId,
      dto,
      cleanSlug,
      cleanUrl,
    );
  }

  // GET /api/links
  @Get()
  async listLinks(
    @currentUserDecorator.CurrentUser()
    user: currentUserDecorator.CurrentUserPayload,
  ) {
    return this.linksService.listForWorkspace(user.workspaceId);
  }
}
