import { Repository } from 'typeorm';
import { Newspost } from '../entities/Newspost';
import { User } from '../entities/User';
import {
  NewsPostCreateData,
  NewsPostUpdateData,
  PaginationParams,
  PaginatedResult,
} from '../models/NewsPost';

export class NewspostsRepository {
  private readonly repository: Repository<Newspost>;

  public constructor(repository: Repository<Newspost>) {
    this.repository = repository;
  }

  public async getAll(params: PaginationParams): Promise<PaginatedResult<Newspost>> {
    const [items, total] = await this.repository.findAndCount({
      where: { deleted: false },
      order: { id: 'ASC' },
      skip: params.page * params.size,
      take: params.size,
    });

    return {
      items,
      total,
      page: params.page,
      size: params.size,
    };
  }

  public async getById(id: number): Promise<Newspost | null> {
    return this.repository.findOne({ where: { id, deleted: false } });
  }

  public async create(data: NewsPostCreateData, author: User): Promise<Newspost> {
    const newspost = this.repository.create({
      ...data,
      author,
    });

    return this.repository.save(newspost);
  }

  public async update(id: number, update: NewsPostUpdateData): Promise<Newspost | null> {
    const newspost = await this.repository.findOne({ where: { id, deleted: false } });

    if (!newspost) {
      return null;
    }

    Object.assign(newspost, update);

    return this.repository.save(newspost);
  }

  public async delete(id: number): Promise<number | null> {
    const newspost = await this.repository.findOne({ where: { id, deleted: false } });

    if (!newspost) {
      return null;
    }

    newspost.deleted = true;
    await this.repository.save(newspost);

    return id;
  }
}
