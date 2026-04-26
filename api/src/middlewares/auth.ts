import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { HttpException } from "../utils/http-exception.js";
import { User } from "../models/user.js";

interface AuthPayload {
  id: string;
}

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new HttpException(401, "Invalid or expired token");
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, env.JWT_SECRET) as AuthPayload;
      const user = await User.findById(decoded.id);

      if (!user) {
        throw new HttpException(401, "Invalid or expired token");
      }

      req.user = user;
      next();
    } catch (err) {
      throw new HttpException(401, "Invalid or expired token");
    }
  } catch (error) {
    next(error);
  }
};
