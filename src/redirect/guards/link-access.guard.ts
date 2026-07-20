import {
  CanActivate,
  ExecutionContext,
  GoneException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LinksRepository } from '../../links/links.repository.js';

@Injectable()
export class LinkAccessGuard implements CanActivate {
  constructor(private linksRepo: LinksRepository) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const slug = req.params.slug;

    // Step 1: find the link
    const link = await this.linksRepo.findBySlug(slug);
    if (!link) throw new NotFoundException('This link does not exist');

    // Step 2: bots always get through (they need to see the page for preview cards,
    // and they shouldn't be blocked by click limits meant for real visitors)
    if (req.isBot) {
      req.resolvedLink = link;
      return true;
    }

    // Step 3: check expiry
    if (link.expiresAt && link.expiresAt < new Date()) {
      throw new GoneException('This link has expired');
    }

    // Step 4: check click limit
    if (link.maxClicks && link.clickCount >= link.maxClicks) {
      throw new GoneException(
        'This link has reached its maximum number of clicks',
      );
    }

    // Step 5: attach the link to the request so Controller/Interceptors don't re-query it
    req.resolvedLink = link;
    return true;
  }
}
