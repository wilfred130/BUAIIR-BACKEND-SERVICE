import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('research_area')
export class ResearchArea {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  iconName: string;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column('simple-array')
  topics: string[];

  @Column()
  papers: number;

  @Column()
  researchers: number;
}
