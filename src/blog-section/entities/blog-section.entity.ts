import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Blog } from 'src/blog/entities/blog.entity';
import { News } from 'src/news/entities/news.entity';

@Entity('blog_sections')
export class BlogSection {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subtitle: string;

  @Column('text')
  description: string;

  @ManyToOne(() => Blog, (blog) => blog.content, {
    onDelete: 'CASCADE',
  })
  blog: Blog;
}


