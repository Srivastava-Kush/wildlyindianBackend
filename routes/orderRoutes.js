import express from 'express';
import { getOrders, getMyOrders } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, admin, getOrders);
router.route('/myorders').get(protect, getMyOrders);

export default router;
