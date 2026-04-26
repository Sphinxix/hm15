"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const hash_1 = require("../utils/hash");
const ValidationError_1 = require("../errors/ValidationError");
const NewspostsServiceError_1 = require("../errors/NewspostsServiceError");
class AuthService {
    constructor(usersRepository, jwtSecret) {
        this.usersRepository = usersRepository;
        this.jwtSecret = jwtSecret;
    }
    createToken(user) {
        const token = jsonwebtoken_1.default.sign({
            sub: user.id,
            email: user.email,
        }, this.jwtSecret, { expiresIn: '30d' });
        return `Bearer ${token}`;
    }
    async register(data) {
        try {
            const existingUser = await this.usersRepository.getByEmail(data.email);
            if (existingUser) {
                throw new ValidationError_1.ValidationError('User with this email already exists');
            }
            const createdUser = await this.usersRepository.create({
                email: data.email,
                password: (0, hash_1.hashPassword)(data.password),
            });
            return {
                token: this.createToken(createdUser),
            };
        }
        catch (error) {
            if (error instanceof ValidationError_1.ValidationError) {
                throw error;
            }
            throw new NewspostsServiceError_1.NewspostsServiceError('Failed to register user');
        }
    }
    async login(data) {
        try {
            const user = await this.usersRepository.getByEmail(data.email);
            if (!user) {
                throw new ValidationError_1.ValidationError('Invalid email or password');
            }
            const hashedPassword = (0, hash_1.hashPassword)(data.password);
            if (user.password !== hashedPassword) {
                throw new ValidationError_1.ValidationError('Invalid email or password');
            }
            return {
                token: this.createToken(user),
            };
        }
        catch (error) {
            if (error instanceof ValidationError_1.ValidationError) {
                throw error;
            }
            throw new NewspostsServiceError_1.NewspostsServiceError('Failed to login user');
        }
    }
    async getUserById(id) {
        try {
            return await this.usersRepository.getById(id);
        }
        catch {
            throw new NewspostsServiceError_1.NewspostsServiceError('Failed to get user');
        }
    }
}
exports.AuthService = AuthService;
