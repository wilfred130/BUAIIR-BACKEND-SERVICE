import { IsString, IsInt, IsNotEmpty, IsOptional, IsPositive, MaxLength } from 'class-validator';

export class CreatePaperDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(300)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  authors: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  journal: string;

  @IsInt()
  @IsPositive()
  year: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  type: string;

  @IsString()
  @IsNotEmpty()
  abstract: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  doi: string;
}
