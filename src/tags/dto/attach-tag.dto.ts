import { IsString } from 'class-validator';

export class AttachTagDto {
  @IsString()
  linkId: string;

  @IsString()
  tagId: string;
}
