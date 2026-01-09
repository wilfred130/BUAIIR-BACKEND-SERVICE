import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('team_insights')
export class TeamInsight {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  quote: string;

  @Column()
  name: string;

  @Column()
  role: string;

  @Column()
  image: string;

  @Column()
  topic: string;
}
