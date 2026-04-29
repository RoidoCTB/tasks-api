import bcrypt from "bcryptjs";
import crypto from "crypto";
import { authRepository } from "../repositories/auth.repository";
import { sendVerificationEmail } from "../lib/email";
import { generateAccessToken, generateRefreshToken, verifyToken } from "../lib/jwt";
import { SignupInput, LoginInput } from "../schema";

export const authService = {
  async signup(input: SignupInput) {
    const existing = await authRepository.findByEmail(input.email);
    if (existing) {
      throw new Error("An account with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(input.password, 12);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const user = await authRepository.create({
      name: input.name,
      email: input.email,
      password: hashedPassword,
      emailVerificationToken: verificationToken,
    });

    await sendVerificationEmail(user.email, verificationToken, user.name);

    return {
      message: "Account created. Please check your email to verify your account.",
      userId: user.id,
    };
  },

  async verifyEmail(token: string) {
    const user = await authRepository.findByVerificationToken(token);
    if (!user) {
      throw new Error("Invalid or expired verification token");
    }
    if (user.isEmailVerified) {
      throw new Error("Email is already verified");
    }

    await authRepository.verifyEmail(user.id);
    return { message: "Email verified successfully. You can now log in." };
  },

  async login(input: LoginInput) {
    const user = await authRepository.findByEmail(input.email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const passwordMatch = await bcrypt.compare(input.password, user.password);
    if (!passwordMatch) {
      throw new Error("Invalid email or password");
    }

    if (!user.isEmailVerified) {
      throw new Error("Please verify your email before logging in");
    }

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    await authRepository.saveRefreshToken(user.id, refreshToken);

    return {
      accessToken,
      refreshToken,
      user: { id: user.id, name: user.name, email: user.email },
    };
  },

  async refreshToken(token: string) {
    let payload: { userId: string };
    try {
      payload = verifyToken(token);
    } catch {
      throw new Error("Invalid or expired refresh token");
    }

    const user = await authRepository.findById(payload.userId);
    if (!user || user.refreshToken !== token) {
      throw new Error("Refresh token has been revoked");
    }

    const newAccessToken = generateAccessToken(user.id);
    const newRefreshToken = generateRefreshToken(user.id);
    await authRepository.saveRefreshToken(user.id, newRefreshToken);

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  },

  async logout(userId: string) {
    await authRepository.clearRefreshToken(userId);
    return { message: "Logged out successfully" };
  },
};
