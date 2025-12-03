import express from 'express';
import { loginUser, registerUser } from '../controllers/authController';

const router = express.Router();

router.post('/login', loginUser);
router.post('/register', registerUser); // Optional, maybe remove later or protect

export default router;
