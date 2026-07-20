import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class ClickLoggerInterceptor implements NestInterceptor {
  constructor(private prisma: PrismaService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();

    return next.handle().pipe(
      tap(async () => {
        // This only runs AFTER the handler succeeds (guard already passed,
        // controller already ran) — exactly what we want, since we only
        // want to log a click for requests that actually got redirected.
        const link = req.resolvedLink;
        if (!link) return;

        await this.prisma.clickLog.create({
          data: {
            linkId: link.id,
            ipAddress: req.ip,
            userAgent: req.headers['user-agent'] || '',
            isBot: req.isBot || false,
          },
        });
      }),
    );
  }
}
