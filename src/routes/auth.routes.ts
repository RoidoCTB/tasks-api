import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { validate } from "../middleware/validate.middleware";
import { authenticate } from "../middleware/auth.middleware";
import { signupSchema, loginSchema, refreshTokenSchema } from "../schema";

const router = Router();

// POST /api/auth/v1/signup
router.post("/signup", validate(signupSchema), authController.signup);

// GET /api/auth/v1/verify-email?token=...
router.get("/verify-email", authController.verifyEmail);

// POST /api/auth/v1/login
router.post("/login", validate(loginSchema), authController.login);

// POST /api/auth/v1/refresh-token
router.post("/refresh-token", validate(refreshTokenSchema), authController.refreshToken);

// POST /api/auth/v1/logout  (protected)
router.post("/logout", authenticate, authController.logout);

export default router;
