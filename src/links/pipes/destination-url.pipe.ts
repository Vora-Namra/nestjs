import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

const KNOWN_SHORTENER_DOMAINS = ['bit.ly', 'tinyurl.com', 'rebrand.ly'];

@Injectable()
export class DestinationUrlPipe implements PipeTransform {
  transform(value: string): string {
    let url = value.trim();

    // Step 1: add https:// if the user forgot to type it
    if (!/^https?:\/\//i.test(url)) {
      url = `https://${url}`;
    }

    // Step 2: check it's actually a valid, well-formed URL
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch (error) {
      throw new BadRequestException('Destination is not a valid URL');
    }

    // Step 3: block shortening a link that is already shortened elsewhere
    if (KNOWN_SHORTENER_DOMAINS.includes(parsedUrl.hostname)) {
      throw new BadRequestException(
        'Cannot shorten a URL that is already a shortened link',
      );
    }

    return parsedUrl.toString();
  }
}
