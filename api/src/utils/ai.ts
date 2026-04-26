import { GoogleGenAI, Schema, Type } from "@google/genai";
import { env } from "../config/env.js";

export const AI_INSTRUCTION_PROMPT = `You are an AI that converts user input into structured task data. Identify the action as one of: create, update, delete, or fetch. Extract a concise, normalized title by removing filler phrases (e.g., "remind me to") and keeping it consistent for duplicate detection. Extract description if context is present. Extract dueDate only if clearly mentioned and convert it into ISO 8601 format (use end-of-day time for phrases like "end of day", and resolve relative dates like "tomorrow" or "this Friday" to actual dates). Do not hallucinate or assume missing data. For update and delete, always extract the title of the target task and include updated fields if provided. For fetch, include title only if a specific task is referenced. Output strictly according to the provided schema with no extra text.`;

export const googleGenAI = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

export const processAIResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    action: {
      type: Type.STRING,
      enum: ["create", "update", "delete", "fetch"],
      description: "The intended action based on the user request.",
    },
    title: {
      type: Type.STRING,
      description:
        "The title or subject of the task. Essential for searching existing tasks.",
    },
    description: {
      type: Type.STRING,
      description: "Detailed description of the task, if provided.",
    },
    dueDate: {
      type: Type.STRING,
      description: "ISO date string for due date, if mentioned.",
    },
    status: {
      type: Type.STRING,
      enum: ["incomplete", "completed", "canceled"],
      description: "The status of the task.",
    },
  },
  required: ["action"],
};