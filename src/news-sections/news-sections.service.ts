import { Injectable } from '@nestjs/common';
import { CreateNewsSectionDto } from './dto/create-news-section.dto';
import { UpdateNewsSectionDto } from './dto/update-news-section.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { News } from 'src/news/entities/news.entity';
import { Repository } from 'typeorm';
import { NewsSection } from './entities/news-section.entity';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class NewsSectionsService {
  constructor(
    @InjectRepository(News) private readonly newsRepository: Repository<News>,
    @InjectRepository(NewsSection)
    private readonly newsSectionRepository: Repository<NewsSection>,
  ) {}
  async create(id: number, createNewsSectionDto: CreateNewsSectionDto[]) {
    const article = await this.newsRepository.findOne({ where: { id: id } });
    if (!article)
      throw new NotFoundException(`Article with id ${id} not found`);

    const newSections = createNewsSectionDto.map((sectionDto) =>
      this.newsSectionRepository.create({ ...sectionDto, article }),
    );
    return this.newsSectionRepository.save(newSections);
  }

  async findAll(id: number) {
    const newsSections = await this.newsSectionRepository.find({
      where: { article: { id: id } },
    });
    return newsSections;
  }

  findOne(id: number) {
    return this.newsSectionRepository.findOneBy({ id });
  }

  async update(id: number, updateNewsSectionDto: UpdateNewsSectionDto) {
    const newsSection = await this.newsSectionRepository.preload({
      id,
      ...updateNewsSectionDto,
    });
    if (!newsSection)
      throw new NotFoundException(`Blog Section withl id ${id} not found`);
    return this.newsSectionRepository.save(newsSection);
  }

  remove(id: number) {
    return this.newsSectionRepository.delete(id);
  }
}
