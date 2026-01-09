import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('advisors')
export class Advisor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  role: string;

  @Column()
  image: string;

  @Column()
  affiliation: string;
}
