import { Request, Response, NextFunction } from "express";
import z, { ZodError, ZodType } from "zod";

import { HttpException } from "../utils/http-exception.js";

export const validate =
  (schema: ZodType, source: "body" | "params" | "query" = "body") =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      console.log(`validating request ${source}`);

      const parsed = schema.parse(req[source]);

      if (source === "query") {
        req.validatedQuery = parsed;
      } else {
        req[source] = parsed;
      }

      console.log(`validated request ${source}`);

      next();
    } catch (error: any) {
      if (error instanceof ZodError) {
        const errors = z.flattenError(error).fieldErrors;
        return next(new HttpException(400, "Validation failed", { errors }));
      }

      next(error);
    }
  };
