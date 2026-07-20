import { ConflictException, Injectable } from '@nestjs/common';
import { CreateLinkDto } from './dto/create-link.dto.js';
import { LinksRepository } from './links.repository.js';

@Injectable()
export class LinksService {
  constructor(private linksRepo: LinksRepository) {}

  async createLink(
    workspaceId: string,
    dto: CreateLinkDto,
    cleanSlug: string,
    cleanUrl: string,
  ) {
    // Step 1: make sure this slug isn't already taken
    const existing = await this.linksRepo.findBySlug(cleanSlug);
    if (existing) {
      throw new ConflictException(`Slug "${cleanSlug}" is already taken`);
    }

    // Step 2: save it
    return this.linksRepo.create({
      slug: cleanSlug,
      destinationUrl: cleanUrl,
      workspaceId,
      domainId: dto.domainId,
      expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
      maxClicks: dto.maxClicks,
    });
  }

  async listForWorkspace(workspaceId: string) {
    return this.linksRepo.findAllForWorkspace(workspaceId);
  }
}
