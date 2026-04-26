import { Router } from "express";
import multer from "multer";
import os from "os";

import { authenticate } from "../middlewares/auth.js";
import { processMessageSchema } from "../validations/ai.js";
import { validate } from "../middlewares/validate.js";
import * as aiController from "../controllers/ai.js";

const upload = multer({ dest: os.tmpdir() });

const router = Router();

router.use(authenticate);

router.post(
  "/process",
  validate(processMessageSchema),
  aiController.processMessage,
);

router.post(
  "/transcript",
  upload.single("audio"),
  aiController.transcriptAudio,
);

export default router;
