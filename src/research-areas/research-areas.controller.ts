import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ResearchAreasService } from './research-areas.service';
import { CreateResearchAreaDto } from './dto/create-research-area.dto';
import { UpdateResearchAreaDto } from './dto/update-research-area.dto';

@Controller('research-areas')
export class ResearchAreasController {
  constructor(private readonly researchAreasService: ResearchAreasService) {}

  @Post()
  create(@Body() createResearchAreaDto: CreateResearchAreaDto) {
    return this.researchAreasService.create(createResearchAreaDto);
  }

  @Get('/count')
  count() {
    return this.researchAreasService.getCount();
  }

  @Get()
  findAll() {
    return this.researchAreasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.researchAreasService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateResearchAreaDto: UpdateResearchAreaDto,
  ) {
    return this.researchAreasService.update(+id, updateResearchAreaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.researchAreasService.remove(+id);
  }
}
