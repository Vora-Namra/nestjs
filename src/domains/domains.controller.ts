import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { DomainsService } from './domains.service.js';
import { CreateDomainDto } from './dto/create-domain.dto.js';
import { DomainOwnershipGuard } from './guards/domain-ownership.guard.js';
import * as currentUserDecorator from '../common/decorators/current-user.decorator.js';

@Controller('domains')
export class DomainsController {
  constructor(private domainsService: DomainsService) {}

  // POST /api/domains  -> add a new custom domain (not verified yet)
  @Post()
  addDomain(
    @Body() dto: CreateDomainDto,
    @currentUserDecorator.CurrentUser()
    user: currentUserDecorator.CurrentUserPayload,
  ) {
    return this.domainsService.addDomain(user.workspaceId, dto.hostname);
  }

  // GET /api/domains  -> list all domains for the logged-in user's workspace
  @Get()
  listDomains(
    @currentUserDecorator.CurrentUser()
    user: currentUserDecorator.CurrentUserPayload,
  ) {
    return this.domainsService.listForWorkspace(user.workspaceId);
  }

  // POST /api/domains/:id/verify  -> triggers the real DNS check
  @UseGuards(DomainOwnershipGuard)
  @Post(':id/verify')
  verifyDomain(@Param('id') id: string) {
    return this.domainsService.markVerified(id);
  }
}
