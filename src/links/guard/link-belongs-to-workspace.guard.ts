import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LinksRepository } from '../links.repository.js';

// Makes sure a user can't view/edit a link that belongs to someone else's workspace,
// just by guessing another link's ID in the URL.
@Injectable()
export class LinkBelongsToWorkspaceGuard implements CanActivate {
  constructor(private linksRepo: LinksRepository) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const linkId = request.params.id;
    const userWorkspaceId = request.user.workspaceId;

    const link = await this.linksRepo.findById(linkId);
    if (!link) throw new NotFoundException('Link not found');

    if (link.workspaceId !== userWorkspaceId) {
      throw new ForbiddenException(
        'This link does not belong to your workspace',
      );
    }

    return true;
  }
}
