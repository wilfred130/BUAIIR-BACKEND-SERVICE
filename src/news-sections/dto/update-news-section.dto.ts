import { PartialType } from '@nestjs/mapped-types';
import { CreateNewsSectionDto } from './create-news-section.dto';

export class UpdateNewsSectionDto extends PartialType(CreateNewsSectionDto) {}
