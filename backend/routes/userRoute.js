import express from 'express';
import { registerUser, verification, loginUser, logoutUser, verifyOTP, changePassword, forgotPassword} from '../controller/userController.js';
import { isAuthenticated } from '../middleware/isAuthenticated.js';
import { userSchema, validateUser } from '../validators/userValidator.js';
const router=express.Router();

router.post('/register',validateUser(userSchema), registerUser);
router.post('/verify',verification);
router.post('/login', loginUser);
router.post('/logout', isAuthenticated, logoutUser);
router.post('/forgotpassword', forgotPassword);
router.post('/verifyotp/:email',verifyOTP);
router.post('/changePassword/:email',changePassword);
export default router;