import express from 'express';
import {
    getComplaints,
    createComplaint,
    updateComplaint,
    getNearbyProjects,
    getMapComplaints
} from '../controllers/complaints.js';
import { protect, authorize } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/map', getMapComplaints);

router.get('/nearby', protect, authorize('public', 'admin'), getNearbyProjects);

router
    .route('/')
    .get(getComplaints)
    .post(protect, authorize('public'), upload.single('photo'), createComplaint);

router
    .route('/:id')
    .put(protect, authorize('admin'), updateComplaint);

export default router;
