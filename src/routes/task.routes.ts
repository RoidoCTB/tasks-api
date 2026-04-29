import { Router } from "express";
import { taskController } from "../controllers/task.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { createTaskSchema, updateTaskSchema } from "../schema";

const router = Router();

// All task routes require authentication
router.use(authenticate);

// GET    /api/tasks/v1/
router.get("/", taskController.getAll);

// GET    /api/tasks/v1/:id
router.get("/:id", taskController.getOne);

// POST   /api/tasks/v1/
router.post("/", validate(createTaskSchema), taskController.create);

// PATCH  /api/tasks/v1/:id
router.patch("/:id", validate(updateTaskSchema), taskController.update);

// DELETE /api/tasks/v1/:id
router.delete("/:id", taskController.remove);

export default router;
