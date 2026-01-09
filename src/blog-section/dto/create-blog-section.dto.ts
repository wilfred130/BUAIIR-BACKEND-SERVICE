import { IsString, IsInt } from 'class-validator';

export class CreateBlogSectionDto {
  @IsString()
  subtitle: string;

  @IsString()
  description: string;
}
