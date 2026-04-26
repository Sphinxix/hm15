import { Newspost } from '../entities/Newspost';
import {
  NewsPostCreateData,
  NewsPostUpdateData,
  PaginationParams,
  PaginatedResult,
} from '../models/NewsPost';
import { NewspostsRepository } from '../repositories/NewspostsRepository';
import { NewspostsServiceError } from '../errors/NewspostsServiceError';
import { User } from '../entities/User';

export class NewspostsService {
  private readonly repository: NewspostsRepository;

  public constructor(repository: NewspostsRepository) {
    this.repository = repository;
  }

  public async getAll(params: PaginationParams): Promise<PaginatedResult<Newspost>> {
    try {
      return await this.repository.getAll(params);
    } catch {
      throw new NewspostsServiceError('Failed to get newsposts');
    }
  }

  public async getById(id: number): Promise<Newspost | null> {
    try {
      return await this.repository.getById(id);
    } catch {
      throw new NewspostsServiceError('Failed to get newspost by id');
    }
  }

  public async create(data: NewsPostCreateData, author: User): Promise<Newspost> {
    try {
      return await this.repository.create(data, author);
    } catch {
      throw new NewspostsServiceError('Failed to create newspost');
    }
  }

  public async update(id: number, update: NewsPostUpdateData): Promise<Newspost | null> {
    try {
      return await this.repository.update(id, update);
    } catch {
      throw new NewspostsServiceError('Failed to update newspost');
    }
  }

  public async delete(id: number): Promise<number | null> {
    try {
      return await this.repository.delete(id);
    } catch {
      throw new NewspostsServiceError('Failed to delete newspost');
    }
  }

  public throwDemoError(): never {
    throw new NewspostsServiceError('Demo NewspostsServiceError');
  }
}