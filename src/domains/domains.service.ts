import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { DomainsRepository } from './domain.repositor.js';

@Injectable()
export class DomainsService {
  constructor(private domainsRepo: DomainsRepository) {}

  async addDomain(workspaceId: string, hostname: string) {
    const existing = await this.domainsRepo.findByHostname(hostname);
    if (existing) {
      throw new ConflictException('This domain is already registered');
    }

    const verificationToken = randomBytes(8).toString('hex');
    const domain = await this.domainsRepo.create(workspaceId, hostname, verificationToken);

    return {
      ...domain,
      instructions: `[LOCAL MODE] No real DNS needed. Just call POST /api/domains/${domain.id}/verify directly — it will pass automatically after a short simulated delay.`,
    };
  }

  async listForWorkspace(workspaceId: string) {
    return this.domainsRepo.findAllForWorkspace(workspaceId);
  }

  async markVerified(domainId: string) {
    const domain = await this.domainsRepo.findById(domainId);
    if (!domain) throw new NotFoundException('Domain not found');
    return this.domainsRepo.markVerified(domainId);
  }
}