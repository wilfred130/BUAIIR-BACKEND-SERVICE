import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';


@Entity({ name: 'papers' })
export class Paper {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 300 })
  title: string;

  @Column({ type: 'varchar', length: 255 })
  authors: string;

  @Column({ type: 'varchar', length: 255 })
  journal: string;

  @Column({ type: 'int' })
  year: number;

  @Column({ type: 'varchar', length: 255 })
  type: string;

  @Column({ type: 'text' })
  abstract: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  doi: string;
}
