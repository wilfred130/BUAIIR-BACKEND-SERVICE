import { IsString, IsArray, IsInt, Min } from 'class-validator';

export class CreateResearchAreaDto {
  @IsString()
  iconName: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsArray()
  @IsString({ each: true })
  topics: string[];

  @IsInt()
  @Min(0)
  papers: number;

  @IsInt()
  @Min(0)
  researchers: number;
}
