import express from 'express';
const router = express.Router();

import { getRecommendations, getUserRecommendations, markRecommendationAsRead } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

router.use(protect);

router.get('/', getRecommendations);
router.get('/all', getUserRecommendations);
router.put('/:id/read', markRecommendationAsRead);

export default router;
