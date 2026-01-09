import { PartialType } from '@nestjs/mapped-types';
import { CreateResearchAreaDto } from './create-research-area.dto';

export class UpdateResearchAreaDto extends PartialType(CreateResearchAreaDto) {}
