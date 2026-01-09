import { Injectable } from '@nestjs/common';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Blog } from './entities/blog.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class BlogService {
  constructor(
    @InjectRepository(Blog) private readonly blogRepository: Repository<Blog>,
  ) {}
  create(createBlogDto: CreateBlogDto) {
    const newBlog = this.blogRepository.create(createBlogDto);
    return this.blogRepository.save(newBlog);
  }

  async getCount() {
    const count = await this.blogRepository.count();
    return { count };
  }

  findAll() {
    return this.blogRepository.find({ relations: ['content'] });
  }

  findOne(id: number) {
    return this.blogRepository.findOneBy({ id });
  }

  async update(id: number, updateBlogDto: UpdateBlogDto) {
    const blog = await this.blogRepository.preload({
      id,
      ...updateBlogDto,
    });
    if (!blog)
      throw new NotFoundException(`Blog Section withl id ${id} not found`);
    return this.blogRepository.save(blog);
  }

  remove(id: number) {
    return this.blogRepository.delete(id);
  }
}
