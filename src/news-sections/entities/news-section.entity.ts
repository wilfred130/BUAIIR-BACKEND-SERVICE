import { News } from 'src/news/entities/news.entity';
import { PrimaryGeneratedColumn, Column, ManyToOne, Entity } from 'typeorm';

@Entity('news_section')
export class NewsSection {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subtitle: string;

  @Column('text')
  description: string;

  @ManyToOne(() => News, (news) => news.content, {
    onDelete: 'CASCADE',
  })
  article: News;
}
