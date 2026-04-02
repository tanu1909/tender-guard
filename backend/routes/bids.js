import express from 'express';
import { getBids, createBid, updateBid, deleteBid } from '../controllers/bids.js';
import { protect, authorize } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

// Merge params to allow nested routes from tender (e.g. /api/tenders/:tenderId/bids)
const router = express.Router({ mergeParams: true });

router
    .route('/')
    .get(protect, getBids)
    .post(protect, authorize('contractor'), upload.array('documents', 5), createBid);

// Direct bid routes (without tender in URL) are needed since the dashboard provides bid ID directly.
router
    .route('/:id')
    .put(protect, authorize('contractor', 'admin'), updateBid)
    .delete(protect, authorize('contractor', 'admin'), deleteBid);

export default router;
