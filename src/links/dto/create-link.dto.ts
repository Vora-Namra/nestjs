import {
  IsOptional,
  IsString,
  IsInt,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateLinkDto {
  @IsString()
  slug: string; // will be cleaned by SlugSanitizerPipe before it even hits here

  @IsString()
  destinationUrl: string; // will be cleaned by DestinationUrlPipe

  @IsOptional()
  @IsDateString()
  expiresAt?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  maxClicks?: number;

  @IsOptional()
  domainId?: string; // which custom domain this link belongs to (optional)
}
