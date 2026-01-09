import { Injectable } from '@nestjs/common';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { News } from './entities/news.entity';

@Injectable()
export class NewsService {
  constructor(
    @InjectRepository(News)
    private newsRepository: Repository<News>,
  ) {}
  create(createNewsDto: CreateNewsDto) {
    const newArticle = this.newsRepository.create(createNewsDto);
    return this.newsRepository.save(newArticle);
  }

  findAll() {
    return this.newsRepository.find({ relations: ['content'] });
  }

  findOne(id: number) {
    const newsArticle = this.newsRepository.findOne({
      where: { id: id },
      relations: ['content'],
    });
    return newsArticle;
  }

  async update(id: number, updateNewsDto: UpdateNewsDto) {
    const updatedArticle = await this.newsRepository.preload({
      id: id,
      ...updateNewsDto,
    });
    if (!updatedArticle)
      throw new Error(`News article with ID ${id} not found`);
    return this.newsRepository.save(updatedArticle);
  }

  remove(id: number) {
    return this.newsRepository.delete(id);
  }

  async getCount() {
    const count = await this.newsRepository.count();
    return { count };
  }
}
