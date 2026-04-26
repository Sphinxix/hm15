import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import passport from 'passport';
import { AppDataSource } from './database/data-source';
import { Newspost } from './entities/Newspost';
import { User } from './entities/User';
import { PaginationParams } from './models/NewsPost';
import { NewspostsRepository } from './repositories/NewspostsRepository';
import { UsersRepository } from './repositories/UsersRepository';
import { NewspostsService } from './services/NewspostsService';
import { AuthService } from './services/AuthService';
import {
  validateCreateNewspost,
  validateUpdateNewspost,
} from './validators/newsposts.validator';
import { validateLoginUser, validateRegisterUser } from './validators/auth.validator';
import { errorHandler } from './middlewares/errorHandler';
import { requestLogger } from './middlewares/requestLogger';
import { configurePassport } from './passport/jwt';

dotenv.config();

const HOST = process.env.HOST || '0.0.0.0'; // localhost
const PORT = Number(process.env.PORT || 8000);
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';

async function bootstrap() {
  await AppDataSource.initialize();

  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(requestLogger);
  app.use(passport.initialize());

  const newspostOrmRepository = AppDataSource.getRepository(Newspost);
  const userOrmRepository = AppDataSource.getRepository(User);

  const newspostsRepository = new NewspostsRepository(newspostOrmRepository);
  const usersRepository = new UsersRepository(userOrmRepository);

  const newspostsService = new NewspostsService(newspostsRepository);
  const authService = new AuthService(usersRepository, JWT_SECRET);

  configurePassport(passport, authService, JWT_SECRET);

  function parsePagination(query: Request['query']): PaginationParams {
    const page = Number(query.page ?? 0);
    const size = Number(query.size ?? 10);

    return {
      page: Number.isInteger(page) && page >= 0 ? page : 0,
      size: Number.isInteger(size) && size > 0 ? size : 10,
    };
  }

  app.post('/auth/register', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = validateRegisterUser(req.body);
      const result = await authService.register(data);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  });

  app.post('/auth/login', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = validateLoginUser(req.body);
      const result = await authService.login(data);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get(
    '/user',
    (req: Request, res: Response, next: NextFunction) => {
      passport.authenticate('jwt', { session: false }, (err: unknown, user: unknown) => {
        if (err) {
          next(err);
          return;
        }

        if (!user) {
          res.status(401).json({ message: 'Request is not authorized' });
          return;
        }

        req.user = user as User;
        next();
      })(req, res, next);
    },
    (req: Request, res: Response) => {
      const user = req.user as User;
      res.json({
        id: user.id,
        email: user.email,
      });
    },
  );

  app.get('/api/newsposts', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const params = parsePagination(req.query);
      const result = await newspostsService.getAll(params);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/newsposts/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const post = await newspostsService.getById(id);

      if (!post) {
        res.status(404).json({ message: 'News post not found' });
        return;
      }

      res.json(post);
    } catch (error) {
      next(error);
    }
  });

  app.post(
    '/api/newsposts',
    (req: Request, res: Response, next: NextFunction) => {
      passport.authenticate('jwt', { session: false }, (err: unknown, user: unknown) => {
        if (err) {
          next(err);
          return;
        }

        if (!user) {
          res.status(401).json({ message: 'Request is not authorized' });
          return;
        }

        req.user = user as User;
        next();
      })(req, res, next);
    },
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const data = validateCreateNewspost(req.body);
        const author = req.user as User;
        const created = await newspostsService.create(data, author);
        res.status(201).json(created);
      } catch (error) {
        next(error);
      }
    },
  );

  app.put('/api/newsposts/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const data = validateUpdateNewspost(req.body);
      const updated = await newspostsService.update(id, data);

      if (!updated) {
        res.status(404).json({ message: 'News post not found' });
        return;
      }

      res.json(updated);
    } catch (error) {
      next(error);
    }
  });

  app.delete('/api/newsposts/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const deletedId = await newspostsService.delete(id);

      if (!deletedId) {
        res.status(404).json({ message: 'News post not found' });
        return;
      }

      res.sendStatus(200);
    } catch (error) {
      next(error);
    }
  });

  app.use(errorHandler);

  const clientDistPath = path.resolve(process.cwd(), '../client/dist');

  app.use(express.static(clientDistPath));

  app.get('/', (_req: Request, res: Response) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });

  app.get('*', (req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/auth') || req.path === '/user') {
      next();
      return;
    }

    res.sendFile(path.join(clientDistPath, 'index.html'));
  });

  app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server:', error);
});