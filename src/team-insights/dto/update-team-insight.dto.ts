import { PartialType } from '@nestjs/mapped-types';
import { CreateTeamInsightDto } from './create-team-insight.dto';

export class UpdateTeamInsightDto extends PartialType(CreateTeamInsightDto) {}
