import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { NewsSectionsService } from './news-sections.service';
import { CreateNewsSectionDto } from './dto/create-news-section.dto';
import { UpdateNewsSectionDto } from './dto/update-news-section.dto';

@Controller('news-sections')
export class NewsSectionsController {
  constructor(private readonly newsSectionsService: NewsSectionsService) {}

  @Post(':id')
  create(
    @Param('id') id: number,
    @Body() createNewsSectionDto: CreateNewsSectionDto[],
  ) {
    return this.newsSectionsService.create(id, createNewsSectionDto);
  }

  @Get(':id')
  findAll(@Param('id') id: number) {
    return this.newsSectionsService.findAll(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.newsSectionsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateNewsSectionDto: UpdateNewsSectionDto,
  ) {
    return this.newsSectionsService.update(+id, updateNewsSectionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.newsSectionsService.remove(+id);
  }
}
