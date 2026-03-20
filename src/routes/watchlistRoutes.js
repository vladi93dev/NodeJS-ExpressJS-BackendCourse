import express from 'express';
import { addToWatchlist } from '../controllers/watchlistController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import requestValidator from '../middleware/requestValidator.js';
import addToWatchlistSchema from '../validators/watchlistValidators.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', requestValidator(addToWatchlistSchema), addToWatchlist);
















export default router;
