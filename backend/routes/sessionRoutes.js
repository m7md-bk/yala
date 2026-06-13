import express from 'express';
const router = express.Router();

import { getSessions, getSessionStats, createSession, completeSession, deleteSession } from '../controllers/sessionController.js';
import { protect } from '../middleware/authMiddleware.js';

router.use(protect);

router.route('/')
  .get(getSessions)
  .post(createSession);

router.get('/stats', getSessionStats);

router.route('/:id')
  .put(completeSession)
  .delete(deleteSession);

export default router;
