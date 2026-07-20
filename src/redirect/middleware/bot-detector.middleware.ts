import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

const BOT_PATTERNS = [
  /whatsapp/i,
  /facebookexternalhit/i,
  /twitterbot/i,
  /slackbot/i,
  /linkedinbot/i,
];

@Injectable()
export class BotDetectorMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const userAgent = req.headers['user-agent'] || '';
    const isBot = BOT_PATTERNS.some((pattern) => pattern.test(userAgent));

    (req as any).isBot = isBot;
    next();
  }
}
