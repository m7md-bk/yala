import express from 'express';
const router = express.Router();

import { getTips, createTip, updateTip, deleteTip } from '../controllers/tipController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.get('/', getTips);

router.use(protect);
router.use(admin);

router.route('/')
  .post(createTip);

router.route('/:id')
  .put(updateTip)
  .delete(deleteTip);

export default router;
