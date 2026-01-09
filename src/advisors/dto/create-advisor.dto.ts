import { IsString } from 'class-validator';

export class CreateAdvisorDto {
  @IsString()
  name: string;

  @IsString()
  role: string;

  @IsString()
  image: string;

  @IsString()
  affiliation: string;
}
