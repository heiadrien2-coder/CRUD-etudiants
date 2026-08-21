import { Router } from 'express';

import { login, profile, refresh, register } from '../controllers/authController';
import { authenticateRequest } from '../middlewares/authMiddleware';

const authRoutes = Router();

authRoutes.post('/register', register);

authRoutes.post('/login', login);

authRoutes.post('/refresh', refresh);

authRoutes.get('/profile', authenticateRequest, profile);

export default authRoutes;
