import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class DomainsRepository {
  constructor(private prisma: PrismaService) {}

  create(workspaceId: string, hostname: string, verificationToken: string) {
    return this.prisma.domain.create({
      data: { workspaceId, hostname, verificationToken },
    });
  }

  findById(id: string) {
    return this.prisma.domain.findUnique({ where: { id } });
  }

  findByHostname(hostname: string) {
    return this.prisma.domain.findUnique({ where: { hostname } });
  }

  findAllForWorkspace(workspaceId: string) {
    return this.prisma.domain.findMany({ where: { workspaceId } });
  }

  markVerified(id: string) {
    return this.prisma.domain.update({
      where: { id },
      data: { verified: true },
    });
  }
}
