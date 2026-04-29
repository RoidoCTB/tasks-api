import { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { AuthRequest } from "../middleware/auth.middleware";

export const authController = {
  async signup(req: Request, res: Response): Promise<void> {
    try {
      const result = await authService.signup(req.body);
      res.status(201).json({ success: true, ...result });
    } catch (error: any) {
      const status = error.message.includes("already exists") ? 409 : 400;
      res.status(status).json({ success: false, message: error.message });
    }
  },

  async verifyEmail(req: Request, res: Response): Promise<void> {
    try {
      const { token } = req.query as { token: string };
      if (!token) {
        res.status(400).json({ success: false, message: "Verification token is required" });
        return;
      }
      const result = await authService.verifyEmail(token);
      res.status(200).json({ success: true, ...result });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  },

  async login(req: Request, res: Response): Promise<void> {
    try {
      const result = await authService.login(req.body);
      res.status(200).json({ success: true, ...result });
    } catch (error: any) {
      const status = error.message.includes("verify") ? 403 : 401;
      res.status(status).json({ success: false, message: error.message });
    }
  },

  async refreshToken(req: Request, res: Response): Promise<void> {
    try {
      const { refreshToken } = req.body;
      const result = await authService.refreshToken(refreshToken);
      res.status(200).json({ success: true, ...result });
    } catch (error: any) {
      res.status(401).json({ success: false, message: error.message });
    }
  },

  async logout(req: AuthRequest, res: Response): Promise<void> {
    try {
      const result = await authService.logout(req.userId!);
      res.status(200).json({ success: true, ...result });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
};
