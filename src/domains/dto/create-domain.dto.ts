import { IsString, Matches } from 'class-validator';

export class CreateDomainDto {
  @IsString()
  @Matches(/^[a-z0-9.-]+\.[a-z]{2,}$/i, {
    message: 'hostname must look like a real domain, e.g. mybrand.com',
  })
  hostname: string;
}
