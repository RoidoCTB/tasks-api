import { prisma } from "../lib/prisma";

export const authRepository = {
  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  async findByVerificationToken(token: string) {
    return prisma.user.findFirst({ where: { emailVerificationToken: token } });
  },

  async create(data: { name: string; email: string; password: string; emailVerificationToken: string }) {
    return prisma.user.create({ data });
  },

  async verifyEmail(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { isEmailVerified: true, emailVerificationToken: null },
    });
  },

  async saveRefreshToken(userId: string, refreshToken: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { refreshToken },
    });
  },

  async clearRefreshToken(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { refreshToken: null },
    });
  },
};
