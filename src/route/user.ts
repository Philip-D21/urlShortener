import express, { Request, Response } from 'express';
import { register, login } from '../controller/auth';
import { getUserById, getAllUsers, getLinkHistory } from '../controller/userController';
import { UserService } from '../services/userService';
import { UrlService } from '../services/urlService';

const router = express.Router();

router.get('/signup', (req: Request, res: Response) => {
  res.render('signup');
});

router.post('/signup', register);

router.get('/login', (req: Request, res: Response) => {
  res.render('login');
});

router.post('/login', login);

router.get('/history/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const userServiceInstance = new UserService();
    const urlServiceInstance = new UrlService();
    
    const user = await userServiceInstance.findById(userId);
    const urls = await urlServiceInstance.getLinkHistoryByUserId(userId);
    
    res.render('link history', { user, urls });
  } catch (error: any) {
    console.error(error);
    res.status(500).render('link history', { user: null, urls: [], error: error.message });
  }
});

// Get link history
router.get('/link-history/:userId', getLinkHistory);

// Get by Id
router.get('/user/:userId', getUserById);

// Get all users
router.get('/users', getAllUsers);

export default router;


