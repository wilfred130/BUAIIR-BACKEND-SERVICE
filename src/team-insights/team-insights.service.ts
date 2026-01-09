import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeamInsightDto } from './dto/create-team-insight.dto';
import { UpdateTeamInsightDto } from './dto/update-team-insight.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TeamInsight } from './entities/team-insight.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TeamInsightsService {
  constructor(
    @InjectRepository(TeamInsight)
    private readonly teamInsightRepository: Repository<TeamInsight>,
  ) {}
  create(createTeamInsightDto: CreateTeamInsightDto) {
    const newInsight = this.teamInsightRepository.create(createTeamInsightDto);
    return this.teamInsightRepository.save(newInsight);
  }

  findAll() {
    return this.teamInsightRepository.find();
  }

  findOne(id: number) {
    return this.teamInsightRepository.findOneBy({ id });
  }

  async update(id: number, updateTeamInsightDto: UpdateTeamInsightDto) {
    const insight = await this.teamInsightRepository.preload({
      id,
      ...updateTeamInsightDto,
    });
    if (!insight)
      throw new NotFoundException(`Insight with id ${id} is not found`);
    return this.teamInsightRepository.save(insight);
  }

  remove(id: number) {
    return this.teamInsightRepository.delete(id);
  }

  async getCount() {
    const count = await this.teamInsightRepository.count();
    return { count };
  }
}
