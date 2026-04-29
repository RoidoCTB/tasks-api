import { taskRepository } from "../repositories/task.repository";
import { CreateTaskInput, UpdateTaskInput } from "../schema";

export const taskService = {
  async getAllTasks(userId: string) {
    return taskRepository.findAllByUser(userId);
  },

  async getTask(id: string, userId: string) {
    const task = await taskRepository.findByIdAndUser(id, userId);
    if (!task) throw new Error("Task not found");
    return task;
  },

  async createTask(userId: string, data: CreateTaskInput) {
    return taskRepository.create(userId, data);
  },

  async updateTask(id: string, userId: string, data: UpdateTaskInput) {
    const task = await taskRepository.findByIdAndUser(id, userId);
    if (!task) throw new Error("Task not found");
    return taskRepository.update(id, userId, data);
  },

  async deleteTask(id: string, userId: string) {
    const task = await taskRepository.findByIdAndUser(id, userId);
    if (!task) throw new Error("Task not found");
    await taskRepository.delete(id, userId);
    return { message: "Task deleted successfully" };
  },
};
