import { Request, Response, NextFunction } from "express";

import { HttpException } from "../utils/http-exception.js";

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof HttpException) {
    console.error(`Http Exception:`, err);

    return res.status(err.status).json({
      success: false,
      message: err.message,
      code: err.code,
      errors: err.errors,
    });
  }

  console.error(`Uncaught Exception:`, err);

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
