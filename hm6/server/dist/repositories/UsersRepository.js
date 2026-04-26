"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersRepository = void 0;
class UsersRepository {
    constructor(repository) {
        this.repository = repository;
    }
    async getById(id) {
        return this.repository.findOne({ where: { id } });
    }
    async getByEmail(email) {
        return this.repository.findOne({ where: { email } });
    }
    async create(data) {
        const user = this.repository.create(data);
        return this.repository.save(user);
    }
}
exports.UsersRepository = UsersRepository;
