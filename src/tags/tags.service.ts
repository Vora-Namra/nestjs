import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TagsRepository } from './tags.repository.js';
import { LinksRepository } from '../links/links.repository.js';

@Injectable()
export class TagsService {
  constructor(
    private tagsRepo: TagsRepository,
    private linksRepo: LinksRepository,
  ) {}

  async createTag(workspaceId: string, name: string) {
    return this.tagsRepo.create(workspaceId, name);
  }

  async listForWorkspace(workspaceId: string) {
    return this.tagsRepo.findAllForWorkspace(workspaceId);
  }

  async attachTagToLink(linkId: string, tagId: string, workspaceId: string) {
    // Step 1: make sure both the link and tag actually exist and belong to this workspace
    const link = await this.linksRepo.findById(linkId);
    if (!link || link.workspaceId !== workspaceId) {
      throw new NotFoundException('Link not found in your workspace');
    }

    const tag = await this.tagsRepo.findById(tagId);
    if (!tag || tag.workspaceId !== workspaceId) {
      throw new NotFoundException('Tag not found in your workspace');
    }

    // Step 2: check it isn't already attached
    const existingLinks = await this.tagsRepo.findLinksForTag(tagId);
    const alreadyAttached = existingLinks.some((row) => row.linkId === linkId);
    if (alreadyAttached) {
      throw new ConflictException('This tag is already attached to this link');
    }

    // Step 3: create the join row
    return this.tagsRepo.attachTagToLink(linkId, tagId);
  }

  async removeTagFromLink(linkId: string, tagId: string) {
    return this.tagsRepo.removeTagFromLink(linkId, tagId);
  }

  async getTagsForLink(linkId: string) {
    const rows = await this.tagsRepo.findTagsForLink(linkId);
    return rows.map((row) => row.tag); // unwrap join rows into plain Tag objects
  }
}
