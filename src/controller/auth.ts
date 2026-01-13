import { Response } from 'express';
import { RegisterRequest, LoginRequest } from '../types';
import { AuthService } from '../services/authService';

const authService = new AuthService();

/**
 * Register a new user
 */
export const register = async (req: RegisterRequest, res: Response): Promise<Response> => {
  try {
    const { username, email, password } = req.body;

    const newUser = await authService.register(username, email, password);

    return res.status(201).json({
      status: 'success',
      data: newUser,
    });
  } catch (error: any) {
    if (error.message === 'Email already exists in the database') {
      return res.status(400).json({
        status: 'failed',
        message: error.message,
      });
    }
    return res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * Login user
 */
export const login = async (req: LoginRequest, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body;

    const { token, user } = await authService.login(email, password);

    return res.status(200).json({
      message: 'Login successful',
      token,
    });
  } catch (error: any) {
    if (error.message === 'Please provide email and password' || error.message === 'Invalid credentials') {
      return res.status(error.message === 'Please provide email and password' ? 400 : 401).json({
        message: error.message,
      });
    }
    return res.status(500).json({
      message: error.message,
      status: 'failed',
    });
  }
};
