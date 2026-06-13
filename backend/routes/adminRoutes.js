import express from 'express';
const router = express.Router();

import { getUsers, getUser, toggleUserStatus, deleteUser } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.use(protect);
router.use(admin);

router.route('/')
  .get(getUsers);

router.route('/:id')
  .get(getUser)
  .put(toggleUserStatus)
  .delete(deleteUser);

export default router;
