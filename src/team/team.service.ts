import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTeamMemberDto } from './dto/create-team.dto';
import { UpdateTeamMemberDto } from './dto/update-team.dto';
import { TeamMember } from './entities/team.entity';

@Injectable()
export class TeamService {
  constructor(
    @InjectRepository(TeamMember)
    private readonly teamMemberRepository: Repository<TeamMember>,
  ) {}
  create(createTeamMemberDto: CreateTeamMemberDto) {
    const newMember = this.teamMemberRepository.create(createTeamMemberDto);
    return this.teamMemberRepository.save(newMember);
  }

  findAll() {
    return this.teamMemberRepository.find();
  }

  findOne(id: number) {
    return this.teamMemberRepository.findOneBy({ id });
  }

  async update(id: number, updateTeamMemberDto: UpdateTeamMemberDto) {
    const existingMember = await this.teamMemberRepository.preload({
      id,
      ...updateTeamMemberDto,
    });
    if (!existingMember) throw new Error('Leader not found');
    return this.teamMemberRepository.save(existingMember);
  }

  remove(id: number) {
    return this.teamMemberRepository.delete(id);
  }

  async getCount() {
    const count = await this.teamMemberRepository.count();
    return { count };
  }
}
