"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const passport_1 = __importDefault(require("passport"));
const data_source_1 = require("./database/data-source");
const Newspost_1 = require("./entities/Newspost");
const User_1 = require("./entities/User");
const NewspostsRepository_1 = require("./repositories/NewspostsRepository");
const UsersRepository_1 = require("./repositories/UsersRepository");
const NewspostsService_1 = require("./services/NewspostsService");
const AuthService_1 = require("./services/AuthService");
const newsposts_validator_1 = require("./validators/newsposts.validator");
const auth_validator_1 = require("./validators/auth.validator");
const errorHandler_1 = require("./middlewares/errorHandler");
const requestLogger_1 = require("./middlewares/requestLogger");
const jwt_1 = require("./passport/jwt");
dotenv_1.default.config();
const HOST = process.env.HOST || '0.0.0.0'; // localhost
const PORT = Number(process.env.PORT || 8000);
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';
async function bootstrap() {
    await data_source_1.AppDataSource.initialize();
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)());
    app.use(express_1.default.json());
    app.use(requestLogger_1.requestLogger);
    app.use(passport_1.default.initialize());
    const newspostOrmRepository = data_source_1.AppDataSource.getRepository(Newspost_1.Newspost);
    const userOrmRepository = data_source_1.AppDataSource.getRepository(User_1.User);
    const newspostsRepository = new NewspostsRepository_1.NewspostsRepository(newspostOrmRepository);
    const usersRepository = new UsersRepository_1.UsersRepository(userOrmRepository);
    const newspostsService = new NewspostsService_1.NewspostsService(newspostsRepository);
    const authService = new AuthService_1.AuthService(usersRepository, JWT_SECRET);
    (0, jwt_1.configurePassport)(passport_1.default, authService, JWT_SECRET);
    function parsePagination(query) {
        const page = Number(query.page ?? 0);
        const size = Number(query.size ?? 10);
        return {
            page: Number.isInteger(page) && page >= 0 ? page : 0,
            size: Number.isInteger(size) && size > 0 ? size : 10,
        };
    }
    app.post('/auth/register', async (req, res, next) => {
        try {
            const data = (0, auth_validator_1.validateRegisterUser)(req.body);
            const result = await authService.register(data);
            res.status(201).json(result);
        }
        catch (error) {
            next(error);
        }
    });
    app.post('/auth/login', async (req, res, next) => {
        try {
            const data = (0, auth_validator_1.validateLoginUser)(req.body);
            const result = await authService.login(data);
            res.json(result);
        }
        catch (error) {
            next(error);
        }
    });
    app.get('/user', (req, res, next) => {
        passport_1.default.authenticate('jwt', { session: false }, (err, user) => {
            if (err) {
                next(err);
                return;
            }
            if (!user) {
                res.status(401).json({ message: 'Request is not authorized' });
                return;
            }
            req.user = user;
            next();
        })(req, res, next);
    }, (req, res) => {
        const user = req.user;
        res.json({
            id: user.id,
            email: user.email,
        });
    });
    app.get('/api/newsposts', async (req, res, next) => {
        try {
            const params = parsePagination(req.query);
            const result = await newspostsService.getAll(params);
            res.json(result);
        }
        catch (error) {
            next(error);
        }
    });
    app.get('/api/newsposts/:id', async (req, res, next) => {
        try {
            const id = Number(req.params.id);
            const post = await newspostsService.getById(id);
            if (!post) {
                res.status(404).json({ message: 'News post not found' });
                return;
            }
            res.json(post);
        }
        catch (error) {
            next(error);
        }
    });
    app.post('/api/newsposts', (req, res, next) => {
        passport_1.default.authenticate('jwt', { session: false }, (err, user) => {
            if (err) {
                next(err);
                return;
            }
            if (!user) {
                res.status(401).json({ message: 'Request is not authorized' });
                return;
            }
            req.user = user;
            next();
        })(req, res, next);
    }, async (req, res, next) => {
        try {
            const data = (0, newsposts_validator_1.validateCreateNewspost)(req.body);
            const author = req.user;
            const created = await newspostsService.create(data, author);
            res.status(201).json(created);
        }
        catch (error) {
            next(error);
        }
    });
    app.put('/api/newsposts/:id', async (req, res, next) => {
        try {
            const id = Number(req.params.id);
            const data = (0, newsposts_validator_1.validateUpdateNewspost)(req.body);
            const updated = await newspostsService.update(id, data);
            if (!updated) {
                res.status(404).json({ message: 'News post not found' });
                return;
            }
            res.json(updated);
        }
        catch (error) {
            next(error);
        }
    });
    app.delete('/api/newsposts/:id', async (req, res, next) => {
        try {
            const id = Number(req.params.id);
            const deletedId = await newspostsService.delete(id);
            if (!deletedId) {
                res.status(404).json({ message: 'News post not found' });
                return;
            }
            res.sendStatus(200);
        }
        catch (error) {
            next(error);
        }
    });
    app.use(errorHandler_1.errorHandler);
    const clientDistPath = path_1.default.resolve(process.cwd(), '../client/dist');
    app.use(express_1.default.static(clientDistPath));
    app.get('/', (_req, res) => {
        res.sendFile(path_1.default.join(clientDistPath, 'index.html'));
    });
    app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api') || req.path.startsWith('/auth') || req.path === '/user') {
            next();
            return;
        }
        res.sendFile(path_1.default.join(clientDistPath, 'index.html'));
    });
    app.listen(PORT, HOST, () => {
        console.log(`Server running at http://${HOST}:${PORT}`);
    });
}
bootstrap().catch((error) => {
    console.error('Failed to start server:', error);
});
