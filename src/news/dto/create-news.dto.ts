import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CreateNewsDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  category: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  date: string;

  @IsString()
  @IsNotEmpty()
  excerpt: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  image: string;
}
