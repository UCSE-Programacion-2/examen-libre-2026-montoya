import { Router } from 'express';
import { login, me, register } from '../controllers/auth.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
// verifyToken corre ANTES que "me": si no hay token válido, "me" nunca se ejecuta
router.get('/me', verifyToken, me);

export default router;
