import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TagsRepository {
  constructor(private prisma: PrismaService) {}

  create(workspaceId: string, name: string) {
    return this.prisma.tag.create({
      data: { workspaceId, name },
    });
  }

  findById(id: string) {
    return this.prisma.tag.findUnique({ where: { id } });
  }

  findAllForWorkspace(workspaceId: string) {
    return this.prisma.tag.findMany({ where: { workspaceId } });
  }

  // This is the actual Many-to-Many write —
  // it creates one row in the LinkTag join table.
  attachTagToLink(linkId: string, tagId: string) {
    return this.prisma.linkTag.create({
      data: { linkId, tagId },
    });
  }

  removeTagFromLink(linkId: string, tagId: string) {
    return this.prisma.linkTag.delete({
      where: {
        linkId_tagId: { linkId, tagId }, // composite key, matches @@id([linkId, tagId]) in schema
      },
    });
  }

  // Given one link, find all tags attached to it (many tags per link)
  findTagsForLink(linkId: string) {
    return this.prisma.linkTag.findMany({
      where: { linkId },
      include: { tag: true },
    });
  }

  // Given one tag, find all links using it (many links per tag)
  findLinksForTag(tagId: string) {
    return this.prisma.linkTag.findMany({
      where: { tagId },
      include: { link: true },
    });
  }
}
