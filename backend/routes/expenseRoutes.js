import express from 'express';
const router = express.Router();

import { getExpenses, getExpenseStats, createExpense, updateExpense, deleteExpense } from '../controllers/expenseController.js';
import { protect } from '../middleware/authMiddleware.js';

router.use(protect);

router.route('/')
  .get(getExpenses)
  .post(createExpense);

router.get('/stats', getExpenseStats);

router.route('/:id')
  .put(updateExpense)
  .delete(deleteExpense);

export default router;
