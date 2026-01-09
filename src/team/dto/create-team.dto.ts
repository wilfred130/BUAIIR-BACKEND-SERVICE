import { IsString, IsArray, IsEmail } from 'class-validator';

export class CreateTeamMemberDto {
  @IsString()
  name: string;

  @IsString()
  role: string;

  @IsString()
  image: string;

  @IsString()
  bio: string;

  @IsArray()
  @IsString({ each: true })
  expertise: string[];

  @IsString()
  linkedin: string;

  @IsString()
  twitter: string;

  @IsEmail()
  email: string;
}
