import express from "express";
import {
  signup,
  verifyEmail,       // ✅ keep this name
  login,
  getMe,
  forgotPassword,
  resetPassword,
  resendVerification
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ---------------- AUTH ROUTES ----------------
router.post("/signup", signup);
router.post("/verify-email", verifyEmail);   // ✅ route to verify via OTP/email code
router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.post("/resend-verification", resendVerification);

export default router;
