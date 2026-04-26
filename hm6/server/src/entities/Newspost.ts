import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './User';

@Entity('posts')
export class Newspost {
  @PrimaryGeneratedColumn()
  public id!: number;

  @Index()
  @Column({ length: 50 })
  public header!: string;

  @Column({ length: 256 })
  public text!: string;

  @Column({
    type: 'enum',
    enum: ['Politic', 'Business', 'Sport', 'Other'],
    default: 'Other',
  })
  public genre!: 'Politic' | 'Business' | 'Sport' | 'Other';

  @Column({ default: false })
  public isPrivate!: boolean;

  @Index()
  @Column({ default: false })
  public deleted!: boolean;

  @CreateDateColumn({ name: 'create_date' })
  public createDate!: Date;

  @Index()
  @ManyToOne(() => User, (user) => user.newsposts, { eager: true, nullable: false })
  public author!: User;
}