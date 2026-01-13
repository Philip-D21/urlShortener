import { Request, Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { AuthService } from '../services/authService';

const authService = new AuthService();

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Please provide a JWT token' });
  }

  try {
    const decoded = authService.verifyToken(token);
    (req as AuthRequest).user = decoded;
    next();
  } catch (error: any) {
    if (error.message === 'Token has expired') {
      return res.status(401).json({ message: error.message });
    }
    return res.status(401).json({ message: 'Invalid token' });
  }
};
