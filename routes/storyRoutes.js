import express from 'express';
import {
  getStories,
  getStoryById,
  createStory,
  updateStory,
  deleteStory,
  submitStory,
} from '../controllers/storyController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getStories).post(protect, admin, createStory);
router.post('/submit', protect, submitStory);
router
  .route('/:id')
  .get(getStoryById)
  .put(protect, admin, updateStory)
  .delete(protect, admin, deleteStory);

export default router;
