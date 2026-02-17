import express from 'express';
import { register, login, getPendingUsers, approveUser, rejectUser, getSystemStats } from '../controllers/authController';
import { authMiddleware } from '../middleware/authMiddleware';
import { validate } from '../middleware/validateRequest';
import { registerSchema, loginSchema } from '../utils/validationSchemas';

const router = express.Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/pending-users', authMiddleware, getPendingUsers);
router.put('/approve/:id', authMiddleware, approveUser);
router.delete('/reject/:id', authMiddleware, rejectUser);
router.get('/stats', authMiddleware, getSystemStats);

export default router;
