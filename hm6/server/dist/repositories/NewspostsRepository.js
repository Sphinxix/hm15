"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewspostsRepository = void 0;
class NewspostsRepository {
    constructor(repository) {
        this.repository = repository;
    }
    async getAll(params) {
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
    async getById(id) {
        return this.repository.findOne({ where: { id, deleted: false } });
    }
    async create(data, author) {
        const newspost = this.repository.create({
            ...data,
            author,
        });
        return this.repository.save(newspost);
    }
    async update(id, update) {
        const newspost = await this.repository.findOne({ where: { id, deleted: false } });
        if (!newspost) {
            return null;
        }
        Object.assign(newspost, update);
        return this.repository.save(newspost);
    }
    async delete(id) {
        const newspost = await this.repository.findOne({ where: { id, deleted: false } });
        if (!newspost) {
            return null;
        }
        newspost.deleted = true;
        await this.repository.save(newspost);
        return id;
    }
}
exports.NewspostsRepository = NewspostsRepository;
