import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAdvisorDto } from './dto/create-advisor.dto';
import { UpdateAdvisorDto } from './dto/update-advisor.dto';
import { Advisor } from './entities/advisor.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class AdvisorsService {
  constructor(
    @InjectRepository(Advisor)
    private readonly advisorRepository: Repository<Advisor>,
  ) {}
  create(createAdvisorDto: CreateAdvisorDto) {
    const newAdvisor = this.advisorRepository.create(createAdvisorDto);
    return this.advisorRepository.save(newAdvisor);
  }

  findAll() {
    return this.advisorRepository.find();
  }

  findOne(id: number) {
    return this.advisorRepository.findOneBy({ id });
  }

  async update(id: number, updateAdvisorDto: UpdateAdvisorDto) {
    const advisor = await this.advisorRepository.preload({
      id,
      ...updateAdvisorDto,
    });
    if (!advisor)
      throw new NotFoundException(`Advisor with id ${id} not found`);
    return this.advisorRepository.save(advisor);
  }

  remove(id: number) {
    return this.advisorRepository.delete(id);
  }
}
