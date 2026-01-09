import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('team_members')
export class TeamMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  role: string;

  @Column()
  image: string;

  @Column({ type: 'text' })
  bio: string;

  @Column('simple-array')
  expertise: string[];

  @Column()
  linkedin: string;

  @Column()
  twitter: string;

  @Column()
  email: string;
}
