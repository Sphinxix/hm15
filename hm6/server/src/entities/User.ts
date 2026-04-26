import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Newspost } from './Newspost';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  public id!: number;

  @Index({ unique: true })
  @Column()
  public email!: string;

  @Column()
  public password!: string;

  @Column({ default: false })
  public deleted!: boolean;

  @OneToMany(() => Newspost, (newspost) => newspost.author)
  public newsposts!: Newspost[];
}