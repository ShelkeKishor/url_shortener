import express from 'express'
import { handleHealthCheck } from '../controllers/health.js';

const router = express.Router();

router.get('/', handleHealthCheck);

export default router;