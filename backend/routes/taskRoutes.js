import express from 'express';
const router = express.Router();

import { getTasks, getTask, createTask, updateTask, deleteTask, completeSubtask } from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

router.use(protect);

router.route('/')
  .get(getTasks)
  .post(createTask);

router.route('/:id')
  .get(getTask)
  .put(updateTask)
  .delete(deleteTask);

router.put('/:id/subtask', completeSubtask);

export default router;
