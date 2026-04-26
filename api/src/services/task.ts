import mongoose, { QueryFilter } from "mongoose";

import { HttpException } from "../utils/http-exception.js";
import { ITask, Task } from "../models/task.js";
import {
  CreateTaskBody,
  UpdateTaskBody,
  GetTasksQuery,
} from "../validations/task.js";

export const createTask = async (
  data: CreateTaskBody,
  userId: mongoose.Types.ObjectId,
) => {
  console.log("Creating task for user:", userId);
  const task = await Task.create({
    ...data,
    createdBy: userId,
  });
  return task;
};

export const getTasks = async (
  query: GetTasksQuery,
  userId: mongoose.Types.ObjectId,
) => {
  const { status, page = 1, limit = 10 } = query;
  const skip = (page - 1) * limit;

  const filter: QueryFilter<ITask> = { createdBy: userId };
  if (status) {
    filter.status = status;
  }

  const [tasks, total] = await Promise.all([
    Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Task.countDocuments(filter),
  ]);

  return {
    tasks,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

export const getTaskById = async (
  taskId: string,
  userId: mongoose.Types.ObjectId,
) => {
  const task = await Task.findOne({ _id: taskId, createdBy: userId });
  if (!task) {
    console.error("Task not found for id:", taskId);
    throw new HttpException(404, "Task not found");
  }

  return task;
};

export const updateTask = async (
  taskId: string,
  data: UpdateTaskBody,
  userId: mongoose.Types.ObjectId,
) => {
  const task = await Task.findOne({ _id: taskId, createdBy: userId });

  if (!task) {
    console.error("Task not found for update, id:", taskId);
    throw new HttpException(404, "Task not found");
  }

  if (data.status === "completed" && task.status !== "completed") {
    task.completedAt = new Date();
  } else if (data.status && data.status !== "completed") {
    task.completedAt = null;
  }

  Object.assign(task, data);
  await task.save();

  return task;
};

export const deleteTask = async (
  taskId: string,
  userId: mongoose.Types.ObjectId,
) => {
  const task = await Task.findOneAndDelete({
    _id: new mongoose.Types.ObjectId(taskId),
    createdBy: userId,
  });
  if (!task) {
    console.error("Task not found for deletion, id:", taskId);
    throw new HttpException(404, "Task not found");
  }

  return task;
};
