import {
  Controller,
  Get,
  Param,
  Req,
  Res,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { RedirectService } from './redirect.service.js';
import { LinkAccessGuard } from './guards/link-access.guard.js';
import { ClickLoggerInterceptor } from './interceptors/click-logger.interceptor.js';
import { ClickCountInterceptor } from './interceptors/click-count.interceptor.js';
import { Public } from '../common/decorators/public.decorator.js';

@Controller('r')
export class RedirectController {
  constructor(private redirectService: RedirectService) {}

  // GET /:slug   (public route, excluded from /api prefix in main.ts)
  @Public()
  @UseGuards(LinkAccessGuard)
  @UseInterceptors(ClickLoggerInterceptor, ClickCountInterceptor)
  @Get(':slug')
  async redirect(
    @Param('slug') slug: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const link = (req as any).resolvedLink;
    const isBot = (req as any).isBot;

    if (isBot) {
      const html = this.redirectService.buildBotPreviewHtml(
        link.destinationUrl,
      );
      return res.status(200).send(html);
    }

    return res.redirect(302, link.destinationUrl);
  }
}
