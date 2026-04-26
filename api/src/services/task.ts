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

export const getTaskKPIs = async (userId: mongoose.Types.ObjectId) => {
  const now = new Date();

  const [result] = await Task.aggregate([
    { $match: { createdBy: userId } },
    {
      $facet: {
        totalTasks: [{ $count: "count" }],
        completedTasks: [
          { $match: { status: "completed" } },
          { $count: "count" },
        ],
        incompleteTasks: [
          { $match: { status: "incomplete" } },
          { $count: "count" },
        ],
        canceledTasks: [
          { $match: { status: "canceled" } },
          { $count: "count" },
        ],
        overdueTasks: [
          {
            $match: { status: "incomplete", dueDate: { $lt: now, $ne: null } },
          },
          { $count: "count" },
        ],
        completedOnTime: [
          {
            $match: {
              status: "completed",
              $expr: {
                $and: [
                  { $ne: ["$dueDate", null] },
                  { $ne: ["$completedAt", null] },
                  { $lte: ["$completedAt", "$dueDate"] },
                ],
              },
            },
          },
          { $count: "count" },
        ],
        completedLate: [
          {
            $match: {
              status: "completed",
              $expr: {
                $and: [
                  { $ne: ["$dueDate", null] },
                  { $ne: ["$completedAt", null] },
                  { $gt: ["$completedAt", "$dueDate"] },
                ],
              },
            },
          },
          { $count: "count" },
        ],
      },
    },
    {
      $project: {
        totalTasks: {
          $ifNull: [{ $arrayElemAt: ["$totalTasks.count", 0] }, 0],
        },
        completedTasks: {
          $ifNull: [{ $arrayElemAt: ["$completedTasks.count", 0] }, 0],
        },
        incompleteTasks: {
          $ifNull: [{ $arrayElemAt: ["$incompleteTasks.count", 0] }, 0],
        },
        canceledTasks: {
          $ifNull: [{ $arrayElemAt: ["$canceledTasks.count", 0] }, 0],
        },
        overdueTasks: {
          $ifNull: [{ $arrayElemAt: ["$overdueTasks.count", 0] }, 0],
        },
        completedOnTime: {
          $ifNull: [{ $arrayElemAt: ["$completedOnTime.count", 0] }, 0],
        },
        completedLate: {
          $ifNull: [{ $arrayElemAt: ["$completedLate.count", 0] }, 0],
        },
      },
    },
  ]);

  const stats = result || {
    totalTasks: 0,
    completedTasks: 0,
    incompleteTasks: 0,
    canceledTasks: 0,
    overdueTasks: 0,
    completedOnTime: 0,
    completedLate: 0,
  };

  const {
    totalTasks,
    completedTasks,
    incompleteTasks,
    canceledTasks,
    overdueTasks,
    completedOnTime,
    completedLate,
  } = stats;

  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return {
    totalTasks,
    completedTasks,
    incompleteTasks,
    canceledTasks,
    overdueTasks,
    completedOnTime,
    completedLate,
    completionRate,
  };
};
