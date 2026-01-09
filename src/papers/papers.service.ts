import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePaperDto } from './dto/create-paper.dto';
import { UpdatePaperDto } from './dto/update-paper.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paper } from './entities/paper.entity';

@Injectable()
export class PapersService {
  constructor(
    @InjectRepository(Paper) private paperRepository: Repository<Paper>,
  ) {}

  create(createPaperDto: CreatePaperDto) {
    const new_paper = this.paperRepository.create(createPaperDto);
    return this.paperRepository.save(new_paper);
  }

  findAll() {
    const papers = this.paperRepository.find();
    return papers;
  }

  findOne(id: number) {
    const paper = this.paperRepository.findOneBy({ id });
    return paper;
  }

  async update(id: number, updatePaperDto: UpdatePaperDto) {
    const paper = await this.paperRepository.preload({ id, ...updatePaperDto });
    if (!paper) throw new NotFoundException(`Paper with id ${id} not found`);
    return this.paperRepository.save(paper);
  }

  remove(id: number) {
    const paper = this.paperRepository.delete(id);
    return paper;
  }

  async getCount() {
    const count = await this.paperRepository.count();
    return { count };
  }
}
