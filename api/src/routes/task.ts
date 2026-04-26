import { Router } from "express";

import { authenticate } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import * as taskController from "../controllers/task.js";
import {
  createTaskSchema,
  updateTaskSchema,
  getTasksQuerySchema,
  taskIdParamSchema,
} from "../validations/task.js";

const router = Router();

router.use(authenticate);

router.post("/", validate(createTaskSchema), taskController.createTask);
router.get(
  "/",
  validate(getTasksQuerySchema, "query"),
  taskController.getTasks,
);
router.get("/kpi", taskController.getTaskKPIs);
router.get(
  "/:id",
  validate(taskIdParamSchema, "params"),
  taskController.getTaskById,
);
router.patch(
  "/:id",
  validate(taskIdParamSchema, "params"),
  validate(updateTaskSchema),
  taskController.updateTask,
);
router.delete(
  "/:id",
  validate(taskIdParamSchema, "params"),
  taskController.deleteTask,
);

export default router;
