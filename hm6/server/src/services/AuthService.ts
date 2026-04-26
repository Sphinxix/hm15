import jwt from 'jsonwebtoken';
import { UsersRepository } from '../repositories/UsersRepository';
import { User } from '../entities/User';
import { UserLoginData, UserRegisterData } from '../models/User';
import { hashPassword } from '../utils/hash';
import { ValidationError } from '../errors/ValidationError';
import { NewspostsServiceError } from '../errors/NewspostsServiceError';

type AuthResponse = {
  token: string;
};

export class AuthService {
  private readonly usersRepository: UsersRepository;
  private readonly jwtSecret: string;

  public constructor(usersRepository: UsersRepository, jwtSecret: string) {
    this.usersRepository = usersRepository;
    this.jwtSecret = jwtSecret;
  }

  private createToken(user: User): string {
    const token = jwt.sign(
      {
        sub: user.id,
        email: user.email,
      },
      this.jwtSecret,
      { expiresIn: '30d' },
    );

    return `Bearer ${token}`;
  }

  public async register(data: UserRegisterData): Promise<AuthResponse> {
    try {
      const existingUser = await this.usersRepository.getByEmail(data.email);

      if (existingUser) {
        throw new ValidationError('User with this email already exists');
      }

      const createdUser = await this.usersRepository.create({
        email: data.email,
        password: hashPassword(data.password),
      });

      return {
        token: this.createToken(createdUser),
      };
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }

      throw new NewspostsServiceError('Failed to register user');
    }
  }

  public async login(data: UserLoginData): Promise<AuthResponse> {
    try {
      const user = await this.usersRepository.getByEmail(data.email);

      if (!user) {
        throw new ValidationError('Invalid email or password');
      }

      const hashedPassword = hashPassword(data.password);

      if (user.password !== hashedPassword) {
        throw new ValidationError('Invalid email or password');
      }

      return {
        token: this.createToken(user),
      };
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }

      throw new NewspostsServiceError('Failed to login user');
    }
  }

  public async getUserById(id: number): Promise<User | null> {
    try {
      return await this.usersRepository.getById(id);
    } catch {
      throw new NewspostsServiceError('Failed to get user');
    }
  }
}