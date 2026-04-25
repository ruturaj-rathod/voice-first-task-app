import { NextFunction, Request, Response } from "express";

import { transformResponse } from "../utils/transform-response.js";
import * as authService from "../services/auth.js";
import {
  authResponseSchema,
  LoginBody,
  SignupBody,
} from "../validations/auth.js";

export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const body = req.body as SignupBody;
    console.log("Signup body:", { name: body.name, email: body.email });

    const result = await authService.signup(body);
    console.log("Signup result:", result);

    res.status(201).json(transformResponse(authResponseSchema, result));
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const body = req.body as LoginBody;
    console.log("Login body:", { email: body.email });

    const result = await authService.login(body);
    console.log("Login result:", result);

    res.status(200).json(transformResponse(authResponseSchema, result));
  } catch (error) {
    next(error);
  }
};
