import { Router } from "express";
import {
  checkAuth,
  forgotPassword,
  login,
  logout,
  resetPassword,
  signUp,
  updateProfile,
  verifyEmail,
} from "../controllers/user.controller";
import { isAuthenticated } from "../middlewares/isAuthenticated";
import { catchAsync } from "../utils/catchAsync";

const router = Router();

router.get("/check-auth", isAuthenticated, catchAsync(checkAuth));
router.post("/signup", catchAsync(signUp));
router.post("/login", catchAsync(login));
router.post("/logout", catchAsync(logout));
router.post("/verify-email", catchAsync(verifyEmail));
router.post("/forgot-password", catchAsync(forgotPassword));
router.post("/reset-password/:token", catchAsync(resetPassword));
router.put("/profile/update", isAuthenticated, catchAsync(updateProfile));

export default router;
