import { PartialType } from '@nestjs/mapped-types';
import { CreateBlogSectionDto } from './create-blog-section.dto';

export class UpdateBlogSectionDto extends PartialType(CreateBlogSectionDto) {}
