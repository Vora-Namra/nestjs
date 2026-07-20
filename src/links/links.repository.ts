import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class LinksRepository {
  constructor(private prisma: PrismaService) {}

  create(data: {
    slug: string;
    destinationUrl: string;
    workspaceId: string;
    domainId?: string;
    expiresAt?: Date;
    maxClicks?: number;
  }) {
    return this.prisma.link.create({ data });
  }

  findBySlug(slug: string) {
    return this.prisma.link.findUnique({ where: { slug } });
  }

  findById(id: string) {
    return this.prisma.link.findUnique({ where: { id } });
  }

  findAllForWorkspace(workspaceId: string) {
    return this.prisma.link.findMany({
      where: { workspaceId },
      include: { tags: { include: { tag: true } } }, // Many-to-Many preview
      orderBy: { createdAt: 'desc' },
    });
  }

  incrementClickCount(linkId: string) {
    return this.prisma.link.update({
      where: { id: linkId },
      data: { clickCount: { increment: 1 } },
    });
  }
}
