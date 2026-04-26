import { NextFunction, Request, Response } from "express";

import { IUser } from "../models/user.js";
import { transformResponse } from "../utils/transform-response.js";
import * as aiService from "../services/ai.js";
import * as assemblyService from "../services/assembly.js";
import {
  ProcessMessageBody,
  aiMessageProcessResponseTransformSchema,
} from "../validations/ai.js";

export const processMessage = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { message } = req.body as ProcessMessageBody;
    const user = req.user as IUser;
    console.log("Process AI message:", message);

    const result = await aiService.processUserMessage(message, user._id);
    console.log("Process AI result action:", result.action);

    res
      .status(200)
      .json(transformResponse(aiMessageProcessResponseTransformSchema, result));
  } catch (error) {
    next(error);
  }
};

export const transcriptAudio = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No audio file provided" });
      return;
    }

    const filePath = req.file.path;
    const text = await assemblyService.transcribeAudio(filePath);

    res.status(200).json({ transcript: text });
  } catch (error) {
    next(error);
  }
};
