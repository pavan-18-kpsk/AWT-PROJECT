import express from 'express';
import { getCurrentUser, loginUser, logoutUser, registerUser } from '../controllers/user.controller.js';
import { validateUserLogin, validateUserRegistration } from '../validations/user.validations.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const userRouter = express.Router();

userRouter.post('/register', validateUserRegistration, registerUser);
userRouter.post('/login', validateUserLogin, loginUser);
userRouter.post('/logout', logoutUser);
userRouter.get('/me', authenticate, getCurrentUser);

export default userRouter;