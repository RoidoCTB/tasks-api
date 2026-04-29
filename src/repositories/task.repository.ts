import { prisma } from "../lib/prisma";
import { CreateTaskInput, UpdateTaskInput } from "../schema";

export const taskRepository = {
  async findAllByUser(userId: string) {
    return prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  },

  async findByIdAndUser(id: string, userId: string) {
    return prisma.task.findFirst({ where: { id, userId } });
  },

  async create(userId: string, data: CreateTaskInput) {
    return prisma.task.create({
      data: {
        ...data,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        userId,
      },
    });
  },

  async update(id: string, userId: string, data: UpdateTaskInput) {
    return prisma.task.update({
      where: { id },
      data: {
        ...data,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      },
    });
  },

  async delete(id: string, userId: string) {
    return prisma.task.delete({ where: { id } });
  },
};
