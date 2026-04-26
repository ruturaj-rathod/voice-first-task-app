import mongoose from "mongoose";

import { HttpException } from "../utils/http-exception.js";
import { ITask, Task } from "../models/task.js";
import {
  AI_INSTRUCTION_PROMPT,
  googleGenAI,
  processAIResponseSchema,
} from "../utils/ai.js";

type ExtractedInfo = {
  title: string;
  description: string;
  dueDate: Date | null;
  status: "incomplete" | "completed" | "canceled";
};

type AIResponse = {
  action: "create" | "update" | "delete" | "fetch";
  title: string;
  description: string;
  dueDate: Date | null;
  status: "incomplete" | "completed" | "canceled";
};

export const processUserMessage = async (
  message: string,
  userId: mongoose.Types.ObjectId,
) => {
  const { action, title, description, dueDate, status } = await getAiResponse(message);

  // if you want to test without calling the AI, you can hardcode the response like this:
  // const { action, title, description, dueDate, status } = {
  //   action: "create",
  //   title: "quarterly report",
  //   description: "",
  //   dueDate: null,
  //   status: "completed" as const,
  // };

  const extractedInfo: ExtractedInfo = {
    title,
    description,
    dueDate: dueDate ? new Date(dueDate) : null,
    status,
  };

  console.log("Extracted Info:", extractedInfo);

  const existingTask = extractedInfo.title
    ? await Task.findOne(
        {
          createdBy: userId,
          $text: { $search: extractedInfo.title },
        },
        {
          score: { $meta: "textScore" },
        },
      ).sort({ score: { $meta: "textScore" } })
    : null;

  switch (action) {
    case "create":
      return createAction(extractedInfo, userId, existingTask);

    case "update":
    case "delete":
      return mutateAction(extractedInfo, action, existingTask);

    case "fetch":
      return {
        action: "fetch",
        message: `Found the task.`,
        task: existingTask,
        extractedInfo,
      };

    default:
      return {
        action: "unknown",
        message: "Could not understand the requested action.",
      };
  }
};

const getAiResponse = async (message: string): Promise<AIResponse> => {
  const response = await googleGenAI.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `${message}`,
    config: {
      systemInstruction: AI_INSTRUCTION_PROMPT,
      responseMimeType: "application/json",
      responseSchema: processAIResponseSchema,
      temperature: 0, // temperature 0 for deterministic output since we want structured data
    },
  });

  const text = response.text;
  if (!text) {
    throw new HttpException(400, "Failed to generate response from AI");
  }

  console.log("Raw AI response text:", text);

  return JSON.parse(text);
};

const createAction = async (
  info: ExtractedInfo,
  userId: mongoose.Types.ObjectId,
  existingTask: ITask | null = null,
) => {
  if (existingTask) {
    return {
      action: "confirm_create",
      message:
        "A similar task already exists. Do you still want to create this?",
      existingTask,
      extractedInfo: info,
    };
  } else {
    const newTask = await Task.create({
      ...info,
      createdBy: userId,
    });

    return {
      action: "created",
      message: "Task has been created successfully.",
      task: newTask,
    };
  }
};

const mutateAction = async (
  info: ExtractedInfo,
  action: "update" | "delete",
  existingTask: ITask | null,
) => {
  if (!existingTask) {
    return {
      action: "not_found",
      message: `There is no task matching '${info.title}' to ${action}.`,
    };
  }

  return {
    action: `confirm_${action}`,
    message: `Found the task. Do you want to proceed with ${action}?`,
    task: existingTask,
    extractedInfo: info,
  };
};
