import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { RedirectController } from './redirect.controller.js';
import { RedirectService } from './redirect.service.js';
import { LinkAccessGuard } from './guards/link-access.guard.js';
import { ClickLoggerInterceptor } from './interceptors/click-logger.interceptor.js';
import { ClickCountInterceptor } from './interceptors/click-count.interceptor.js';
import { HostResolverMiddleware } from './middleware/host-resolver.middleware.js';
import { BotDetectorMiddleware } from './middleware/bot-detector.middleware.js';
import { DomainsModule } from '../domains/domains.module.js';
import { LinksModule } from '../links/links.module.js';

@Module({
  imports: [DomainsModule, LinksModule],
  controllers: [RedirectController],
  providers: [
    RedirectService,
    LinkAccessGuard,
    ClickLoggerInterceptor,
    ClickCountInterceptor,
  ],
})
export class RedirectModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Order matters: HostResolver runs first, then BotDetector,
    // both BEFORE the Guard even gets a chance to run.
    consumer
      .apply(HostResolverMiddleware, BotDetectorMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.GET });
  }
}
