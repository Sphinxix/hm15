"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewspostsService = void 0;
const NewspostsServiceError_1 = require("../errors/NewspostsServiceError");
class NewspostsService {
    constructor(repository) {
        this.repository = repository;
    }
    async getAll(params) {
        try {
            return await this.repository.getAll(params);
        }
        catch {
            throw new NewspostsServiceError_1.NewspostsServiceError('Failed to get newsposts');
        }
    }
    async getById(id) {
        try {
            return await this.repository.getById(id);
        }
        catch {
            throw new NewspostsServiceError_1.NewspostsServiceError('Failed to get newspost by id');
        }
    }
    async create(data, author) {
        try {
            return await this.repository.create(data, author);
        }
        catch {
            throw new NewspostsServiceError_1.NewspostsServiceError('Failed to create newspost');
        }
    }
    async update(id, update) {
        try {
            return await this.repository.update(id, update);
        }
        catch {
            throw new NewspostsServiceError_1.NewspostsServiceError('Failed to update newspost');
        }
    }
    async delete(id) {
        try {
            return await this.repository.delete(id);
        }
        catch {
            throw new NewspostsServiceError_1.NewspostsServiceError('Failed to delete newspost');
        }
    }
    throwDemoError() {
        throw new NewspostsServiceError_1.NewspostsServiceError('Demo NewspostsServiceError');
    }
}
exports.NewspostsService = NewspostsService;
