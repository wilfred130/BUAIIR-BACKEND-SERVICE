import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';
import { OneToMany } from 'typeorm';
import { BlogSection } from 'src/blog-section/entities/blog-section.entity';
import { NewsSection } from 'src/news-sections/entities/news-section.entity';

@Entity({ name: 'news' })
export class News {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'varchar', length: 255 })
  category: string;

  @Column({ type: 'varchar', length: 255 })
  date: string;

  @Column({ type: 'text' })
  excerpt: string;

  @Column({ type: 'varchar', length: 255 })
  image: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => NewsSection, (newsSection) => newsSection.article, {
    cascade: true,
    eager: true,
  })
  content: NewsSection[];
}
