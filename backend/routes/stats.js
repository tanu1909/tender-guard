import express from 'express';
import { getStats, getNetworkRiskStats } from '../controllers/stats.js';

const router = express.Router();

router.get('/', getStats);
router.get('/network-risk', getNetworkRiskStats);

export default router;
