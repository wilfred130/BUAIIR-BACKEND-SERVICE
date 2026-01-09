import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { BlogSectionService } from './blog-section.service';
import { CreateBlogSectionDto } from './dto/create-blog-section.dto';
import { UpdateBlogSectionDto } from './dto/update-blog-section.dto';

@Controller('blog-section')
export class BlogSectionController {
  constructor(private readonly blogSectionService: BlogSectionService) {}
  @Post(':id')
  create(
    @Param('id') id: number,
    @Body() createBlogSectionDto: CreateBlogSectionDto,
  ) {
    return this.blogSectionService.create(id, createBlogSectionDto);
  }

  @Get(':id')
  findAll(@Param('id') id: number) {
    return this.blogSectionService.findAll(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateBlogSectionDto: UpdateBlogSectionDto,
  ) {
    return this.blogSectionService.update(+id, updateBlogSectionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.blogSectionService.remove(+id);
  }
}
