import { Injectable } from '@nestjs/common';
import { CreateResearchAreaDto } from './dto/create-research-area.dto';
import { UpdateResearchAreaDto } from './dto/update-research-area.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { ResearchArea } from './entities/research-area.entity';

@Injectable()
export class ResearchAreasService {
  constructor(
    @InjectRepository(ResearchArea)
    private researchAreaRepository: Repository<ResearchArea>,
  ) {}
  create(createResearchAreaDto: CreateResearchAreaDto) {
    const newReasearchArea = this.researchAreaRepository.create(
      createResearchAreaDto,
    );
    return this.researchAreaRepository.save(newReasearchArea);
  }

  findAll() {
    return this.researchAreaRepository.find();
  }

  findOne(id: number) {
    return this.researchAreaRepository.findOneBy({ id });
  }

  async update(id: number, updateResearchAreaDto: UpdateResearchAreaDto) {
    const researchArea = await this.researchAreaRepository.preload({
      id: id,
      ...updateResearchAreaDto,
    });
    if (!researchArea) throw new Error(`ResearchArea with ID ${id} not found`);
    return this.researchAreaRepository.save(researchArea);
  }

  remove(id: number) {
    return this.researchAreaRepository.delete(id);
  }

  async getCount() {
    const count = await this.researchAreaRepository.count();
    return { count };
  }
}
