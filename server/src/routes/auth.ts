import { Router } from 'express';
import * as AuthController from '../controllers/auth';
import rateLimit from 'express-rate-limit';

const router = Router();

// Protect against Brute Force attacks on Admin Login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, // Very high limit for local development to prevent blocking
  standardHeaders: true, 
  legacyHeaders: false, 
});

router.post('/login', loginLimiter, AuthController.login);

export default router;
