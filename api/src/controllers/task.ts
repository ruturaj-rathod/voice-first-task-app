import { NextFunction, Request, Response } from "express";

import { IUser } from "../models/user.js";
import { transformResponse } from "../utils/transform-response.js";
import * as taskService from "../services/task.js";
import {
  CreateTaskBody,
  UpdateTaskBody,
  GetTasksQuery,
  taskResponseSchema,
  tasksResponseSchema,
} from "../validations/task.js";

export const createTask = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const body = req.body as CreateTaskBody;
    const user = req.user as IUser;
    console.log("Create task body:", body);

    const task = await taskService.createTask(body, user._id);
    console.log("Create task result:", task);

    res.status(201).json(transformResponse(taskResponseSchema, task));
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const query = req.validatedQuery as GetTasksQuery;
    const user = req.user as IUser;
    console.log("Get tasks query:", query);

    const result = await taskService.getTasks(query, user._id);
    console.log("Get tasks result total:", result.total);

    res.status(200).json(transformResponse(tasksResponseSchema, result));
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params as { id: string };
    const user = req.user as IUser;
    console.log("Get task by id:", id);

    const task = await taskService.getTaskById(id, user._id);
    console.log("Get task by id result:", task);

    res.status(200).json(transformResponse(taskResponseSchema, task));
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params as { id: string };
    const body = req.body as UpdateTaskBody;
    const user = req.user as IUser;
    console.log("Update task body:", body);

    const task = await taskService.updateTask(id, body, user._id);
    console.log("Update task result:", task);

    res.status(200).json(transformResponse(taskResponseSchema, task));
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params as { id: string };

    const user = req.user as IUser;
    console.log("Delete task by id:", id);

    await taskService.deleteTask(id, user._id);
    console.log("Delete task result: success");

    res.status(200).send({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const getTaskKPIs = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = req.user as IUser;
    const kpis = await taskService.getTaskKPIs(user._id);

    res.status(200).json(kpis);
  } catch (error) {
    next(error);
  }
};
