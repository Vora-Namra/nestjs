import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { LinksRepository } from '../../links/links.repository.js';

@Injectable()
export class ClickCountInterceptor implements NestInterceptor {
  constructor(private linksRepo: LinksRepository) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();

    return next.handle().pipe(
      tap(async () => {
        const link = req.resolvedLink;
        if (!link) return;

        // Bots don't count toward the click limit — only real visitors do
        if (req.isBot) return;

        await this.linksRepo.incrementClickCount(link.id);
      }),
    );
  }
}
