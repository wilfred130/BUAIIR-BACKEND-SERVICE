import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { BlogSection } from 'src/blog-section/entities/blog-section.entity';

@Entity('blog_posts')
export class Blog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  excerpt: string;

  @OneToMany(() => BlogSection, (section) => section.blog, {
    cascade: true,
    eager: true,
  })
  content: BlogSection[];

  @Column()
  author: string;

  @Column({ type: 'text' })
  authorBio: string;

  @Column()
  date: string;

  @Column()
  readTime: string;

  @Column()
  category: string;

  @Column()
  imageUrl: string;
}
