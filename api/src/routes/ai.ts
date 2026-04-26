import { Router } from "express";

import { authenticate } from "../middlewares/auth.js";
import { processMessageSchema } from "../validations/ai.js";
import { validate } from "../middlewares/validate.js";
import * as aiController from "../controllers/ai.js";

const router = Router();

router.use(authenticate);

router.post(
  "/process",
  validate(processMessageSchema),
  aiController.processMessage,
);

export default router;
