import { Injectable } from '@nestjs/common';
import { CreateBlogSectionDto } from './dto/create-blog-section.dto';
import { UpdateBlogSectionDto } from './dto/update-blog-section.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Blog } from 'src/blog/entities/blog.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { BlogSection } from './entities/blog-section.entity';

@Injectable()
export class BlogSectionService {
  constructor(
    @InjectRepository(BlogSection)
    private readonly blogSectionRepository: Repository<BlogSection>,
    @InjectRepository(Blog) private readonly blogRepository: Repository<Blog>,
  ) {}

  // async create(id: number, createBlogSectionDto: CreateBlogSectionDto[]) {
  //   const blog = await this.blogRepository.findOne({ where: { id: id } });
  //   if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);

  //   const newSections = createBlogSectionDto.map((sectionDto) =>
  //     this.blogSectionRepository.create({ ...sectionDto, blog }),
  //   );
  //   return this.blogSectionRepository.save(newSections);
  // }

  async create(id: number, createBlogSectionDto: CreateBlogSectionDto) {
    const blog = await this.blogRepository.findOne({ where: { id: id } });
    if (!blog) throw new NotFoundException(`Blog with id ${id} not found`);
    const newSection = this.blogSectionRepository.create({
      ...createBlogSectionDto,
      blog,
    });
    return this.blogSectionRepository.save(newSection);
  }

  // async createArticle(
  //   id: number,
  //   createBlogSectionDto: CreateBlogSectionDto[],
  // ) {
  //   const news = await this.newsRepository.findOne({ where: { id: id } });
  //   if (!news) throw new NotFoundException(`Blog with id ${id} not found`);

  //   const newSections = createBlogSectionDto.map((sectionDto) =>
  //     this.blogSectionRepository.create({ ...sectionDto, news }),
  //   );
  //   return this.blogSectionRepository.save(newSections);
  // }

  async findAll(id: number) {
    const blogSections = await this.blogSectionRepository.find({
      where: { blog: { id: id } },
    });
    return blogSections;
  }

  // async findAllArticles(id: number) {
  //   const blogSections = await this.blogSectionRepository.find({
  //     where: { news: { id: id } },
  //   });
  //   return blogSections;
  // }

  findOne(id: number) {
    return this.blogSectionRepository.findOneBy({ id });
  }

  async update(id: number, updateBlogSectionDto: UpdateBlogSectionDto) {
    const blogSection = await this.blogSectionRepository.preload({
      id,
      ...updateBlogSectionDto,
    });
    if (!blogSection)
      throw new NotFoundException(`Blog Section withl id ${id} not found`);
    return this.blogSectionRepository.save(blogSection);
  }

  remove(id: number) {
    return this.blogSectionRepository.delete(id);
  }
}
