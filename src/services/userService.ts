import { IUser } from '../types';
import { User } from '../models/user';

export class UserService {
  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<IUser | null> {
    return await User.findOne({ email });
  }

  /**
   * Find user by ID
   */
  async findById(userId: string): Promise<IUser | null> {
    return await User.findById(userId);
  }

  /**
   * Create a new user
   */
  async createUser(username: string, email: string, hashedPassword: string): Promise<IUser> {
    return await User.create({
      username,
      email,
      password: hashedPassword,
    });
  }

  /**
   * Get all users
   */
  async getAllUsers(): Promise<IUser[]> {
    return await User.find();
  }

  /**
   * Check if user exists by email
   */
  async userExists(email: string): Promise<boolean> {
    const user = await User.findOne({ email });
    return !!user;
  }
}


