import { Repository } from 'typeorm';
import { User } from '../entities/User';
import { UserCreateData } from '../models/User';

export class UsersRepository {
  private readonly repository: Repository<User>;

  public constructor(repository: Repository<User>) {
    this.repository = repository;
  }

  public async getById(id: number): Promise<User | null> {
    return this.repository.findOne({ where: { id } });
  }

  public async getByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({ where: { email } });
  }

  public async create(data: UserCreateData): Promise<User> {
    const user = this.repository.create(data);
    return this.repository.save(user);
  }
}