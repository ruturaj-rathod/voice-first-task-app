import { Router } from "express";

import { signupBodySchema, loginBodySchema } from "../validations/auth.js";
import { validate } from "../middlewares/validate.js";
import * as authController from "../controllers/auth.js";

const router = Router();

router.post("/signup", validate(signupBodySchema), authController.signup);
router.post("/login", validate(loginBodySchema), authController.login);

export default router;
