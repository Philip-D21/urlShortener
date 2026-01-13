import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserService } from './userService';
import { IUser } from '../types';

export class AuthService {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  /**
   * Register a new user
   */
  async register(username: string, email: string, password: string): Promise<IUser> {
    // Check if user already exists
    const userExists = await this.userService.userExists(email);
    if (userExists) {
      throw new Error('Email already exists in the database');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    return await this.userService.createUser(username, email, hashedPassword);
  }

  /**
   * Login user
   */
  async login(email: string, password: string): Promise<{ token: string; user: IUser }> {
    if (!email || !password) {
      throw new Error('Please provide email and password');
    }

    // Find user
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id.toString(), email: user.email },
      process.env.JWT_SECRET || 'default-secret',
      {
        expiresIn: '1d',
      }
    );

    return { token, user };
  }

  /**
   * Verify JWT token
   */
  verifyToken(token: string): { id: string; email: string } {
    try {
      return jwt.verify(token, process.env.JWT_SECRET || 'default-secret') as { id: string; email: string };
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('Token has expired');
      }
      throw new Error('Invalid token');
    }
  }
}


