import express from 'express';
import {
  getPosts,
  createPost,
  deletePost,
} from '../controllers/communityController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getPosts).post(protect, createPost);
router.route('/:id').delete(protect, admin, deletePost);

export default router;
