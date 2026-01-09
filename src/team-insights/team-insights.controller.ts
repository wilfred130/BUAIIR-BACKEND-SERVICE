import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { TeamInsightsService } from './team-insights.service';
import { CreateTeamInsightDto } from './dto/create-team-insight.dto';
import { UpdateTeamInsightDto } from './dto/update-team-insight.dto';

@Controller('team-insights')
export class TeamInsightsController {
  constructor(private readonly teamInsightsService: TeamInsightsService) {}

  @Post()
  create(@Body() createTeamInsightDto: CreateTeamInsightDto) {
    return this.teamInsightsService.create(createTeamInsightDto);
  }

  @Get('/count')
  count() {
    return this.teamInsightsService.getCount();
  }

  @Get()
  findAll() {
    return this.teamInsightsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.teamInsightsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateTeamInsightDto: UpdateTeamInsightDto,
  ) {
    return this.teamInsightsService.update(+id, updateTeamInsightDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.teamInsightsService.remove(+id);
  }
}
