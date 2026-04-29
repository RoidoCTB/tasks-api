import { Response } from "express";
import { taskService } from "../services/task.service";
import { AuthRequest } from "../middleware/auth.middleware";

export const taskController = {
  async getAll(req: AuthRequest, res: Response): Promise<void> {
    try {
      const tasks = await taskService.getAllTasks(req.userId!);
      res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  async getOne(req: AuthRequest, res: Response): Promise<void> {
    try {
      const id = req.params["id"] as string;
      const task = await taskService.getTask(id, req.userId!);
      res.status(200).json({ success: true, data: task });
    } catch (error: any) {
      res.status(404).json({ success: false, message: error.message });
    }
  },

  async create(req: AuthRequest, res: Response): Promise<void> {
    try {
      const task = await taskService.createTask(req.userId!, req.body);
      res.status(201).json({ success: true, data: task });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  },

  async update(req: AuthRequest, res: Response): Promise<void> {
    try {
      const id = req.params["id"] as string;
      const task = await taskService.updateTask(id, req.userId!, req.body);
      res.status(200).json({ success: true, data: task });
    } catch (error: any) {
      const status = error.message === "Task not found" ? 404 : 400;
      res.status(status).json({ success: false, message: error.message });
    }
  },

  async remove(req: AuthRequest, res: Response): Promise<void> {
    try {
      const id = req.params["id"] as string;
      const result = await taskService.deleteTask(id, req.userId!);
      res.status(200).json({ success: true, ...result });
    } catch (error: any) {
      res.status(404).json({ success: false, message: error.message });
    }
  },
};
