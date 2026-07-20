import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

const RESERVED_SLUGS = [
  'api',
  'admin',
  'login',
  'register',
  'auth',
  'domains',
  'links',
  'tags',
];

@Injectable()
export class SlugSanitizerPipe implements PipeTransform {
  transform(value: string): string {
    // Step 1: clean up the text — lowercase, no spaces
    const cleaned = value.trim().toLowerCase().replace(/\s+/g, '-');

    // Step 2: check the format is correct (letters, numbers, dashes only, 3-30 chars)
    const isValidFormat = /^[a-z0-9-]{3,30}$/.test(cleaned);
    if (!isValidFormat) {
      throw new BadRequestException(
        'Slug must be 3-30 characters, using only letters, numbers, and dashes',
      );
    }

    // Step 3: block words that would clash with our own app routes
    if (RESERVED_SLUGS.includes(cleaned)) {
      throw new BadRequestException(
        `"${cleaned}" is a reserved word, please choose another slug`,
      );
    }

    return cleaned;
  }
}
