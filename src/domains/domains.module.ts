import { Module } from '@nestjs/common';
import { DomainsController } from './domains.controller.js';
import { DomainsService } from './domains.service.js';
import { DomainOwnershipGuard } from './guards/domain-ownership.guard.js';
import { DomainsRepository } from './domain.repositor.js';

@Module({
  controllers: [DomainsController],
  providers: [DomainsService, DomainsRepository, DomainOwnershipGuard],
  exports: [DomainsRepository], // Chunk 6's redirect logic needs to look up domains too
})
export class DomainsModule {}
