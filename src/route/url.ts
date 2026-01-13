import express, { Request, Response } from 'express';
import { authenticate } from '../middleware/authentication';
import {
  createShortenUrl,
  handleUrlAnalytics,
  redirectToLongUrl,
  getQRImage,
} from '../controller/urlController';

const router = express.Router();

router.get('/shorten', async (req: Request, res: Response) => {
  res.render('main');
});

router.post('/shorten', authenticate, createShortenUrl);

router.get('/analytics/:shortId', authenticate, handleUrlAnalytics);

router.get('/qr/:shortId', getQRImage);

export default router;

