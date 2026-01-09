import { IsString } from 'class-validator';

export class CreateBlogDto {
  @IsString()
  title: string;

  @IsString()
  excerpt: string;

  @IsString()
  author: string;

  @IsString()
  authorBio: string;

  @IsString()
  date: string;

  @IsString()
  readTime: string;

  @IsString()
  category: string;

  @IsString()
  imageUrl: string;
}


