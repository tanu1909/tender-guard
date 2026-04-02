import express from 'express';
import {
    getTenders,
    getTender,
    createTender,
    updateTender,
    deleteTender,
    getNearbyTenders
} from '../controllers/tenders.js';
import { protect, authorize } from '../middleware/auth.js';
import bidRouter from './bids.js';

const router = express.Router();

// Re-route into other resource routers
router.use('/:tenderId/bids', bidRouter);

router
    .route('/nearby')
    .get(getNearbyTenders);

router
    .route('/')
    .get(getTenders)
    .post(protect, authorize('admin'), createTender);

router
    .route('/:id')
    .get(getTender)
    .put(protect, authorize('admin'), updateTender)
    .delete(protect, authorize('admin'), deleteTender);

export default router;
