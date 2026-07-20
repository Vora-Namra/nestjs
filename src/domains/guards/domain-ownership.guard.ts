import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DomainsRepository } from '../domain.repositor.js';

@Injectable()
export class DomainOwnershipGuard implements CanActivate {
  constructor(private domainsRepo: DomainsRepository) {}

async canActivate(context: ExecutionContext): Promise<boolean> {
  console.log('>>> DomainOwnershipGuard STARTED');
  const request = context.switchToHttp().getRequest();
  const domainId = request.params.id;

  const domain = await this.domainsRepo.findById(domainId);
  console.log('>>> domain found:', domain);

  if (!domain) throw new NotFoundException('Domain not found');

  console.log('>>> DomainOwnershipGuard PASSED');
  return true;
}
}