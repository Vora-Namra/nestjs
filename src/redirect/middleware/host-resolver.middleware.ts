import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { DomainsRepository } from '../../domains/domain.repositor.js';

@Injectable()
export class HostResolverMiddleware implements NestMiddleware {
  constructor(private domainsRepo: DomainsRepository) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const host = req.headers.host || '';
    const defaultHost = process.env.DEFAULT_SHORTENER_HOST || 'localhost:3000';

    // Step 1: if it's our own default domain, nothing special to resolve
    if (host === defaultHost) {
      (req as any).resolvedDomainId = null;
      return next();
    }

    // Step 2: otherwise, look up which workspace this custom domain belongs to
    const domain = await this.domainsRepo.findByHostname(host);
    (req as any).resolvedDomainId = domain ? domain.id : null;

    next();
  }
}
