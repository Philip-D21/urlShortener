import express, { Request, Response } from 'express';
import { redirectToLongUrl } from '../controller/urlController';

const router = express.Router();

router.route('/').get((req: Request, res: Response) => {
  res.render('landing');
});

// Redirect route for short URLs - must be last to catch all shortId patterns
router.get('/:shortId', redirectToLongUrl);

export default router;

