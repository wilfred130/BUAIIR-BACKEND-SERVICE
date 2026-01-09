import { IsString } from 'class-validator';

export class CreateTeamInsightDto {
  @IsString()
  quote: string;

  @IsString()
  name: string;

  @IsString()
  role: string;

  @IsString()
  image: string;

  @IsString()
  topic: string;
}
