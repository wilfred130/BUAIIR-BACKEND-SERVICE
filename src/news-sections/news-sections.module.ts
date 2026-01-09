import { Module } from '@nestjs/common';
import { NewsSectionsService } from './news-sections.service';
import { NewsSectionsController } from './news-sections.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NewsSection } from './entities/news-section.entity';
import { News } from 'src/news/entities/news.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NewsSection, News])],
  controllers: [NewsSectionsController],
  providers: [NewsSectionsService],
})
export class NewsSectionsModule {}
