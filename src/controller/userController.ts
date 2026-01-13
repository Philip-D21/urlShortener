import { Response } from 'express';
import { AuthRequest } from '../types';
import { UserService } from '../services/userService';
import { UrlService } from '../services/urlService';

const userService = new UserService();
const urlService = new UrlService();

/**
 * Get link history for a user
 */
export const getLinkHistory = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { userId } = req.params;
    const linkHistory = await urlService.getLinkHistoryByUserId(userId);

    if (linkHistory.length > 0) {
      return res.status(200).json({
        status: 'Link history retrieved',
        data: linkHistory,
      });
    } else {
      return res.status(404).json({ message: 'No URLs found for the user' });
    }
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: error.message, data: 'Internal Server Error' });
  }
};

/**
 * Get user by ID
 */
export const getUserById = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { userId } = req.params;
    const user = await userService.findById(userId);

    if (user) {
      return res.status(200).json(user);
    } else {
      return res.status(404).json({ message: 'User not found' });
    }
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

/**
 * Get all users
 */
export const getAllUsers = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const users = await userService.getAllUsers();
    return res.json(users);
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};
