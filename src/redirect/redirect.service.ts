import { Injectable } from '@nestjs/common';

@Injectable()
export class RedirectService {
  // Builds a very basic HTML page for bots so social apps get a preview card
  buildBotPreviewHtml(destinationUrl: string): string {
    return `
      <html>
        <head>
          <meta property="og:title" content="Shared Link" />
          <meta property="og:url" content="${destinationUrl}" />
        </head>
        <body>Redirecting to ${destinationUrl}</body>
      </html>
    `;
  }
}
