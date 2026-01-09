import { Module } from '@nestjs/common';
import { BlogSectionService } from './blog-section.service';
import { BlogSectionController } from './blog-section.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Blog } from 'src/blog/entities/blog.entity';
import { BlogSection } from './entities/blog-section.entity';
import { News } from 'src/news/entities/news.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BlogSection, Blog])],
  controllers: [BlogSectionController],
  providers: [BlogSectionService],
})
export class BlogSectionModule {}
