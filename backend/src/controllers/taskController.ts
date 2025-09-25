import prisma from "../lib/prisma";
import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/apiError";
import { ApiResponse } from "../utils/apiResponse";
import { Request } from "express";
import { createTaskSchema, updateTaskSchema, taskParamsSchema } from "../validation/taskValidation";

interface AuthRequest extends Request {
  userId?: string;
}

export const getTasks = asyncHandler(async (req: AuthRequest, res) => {
  const userId = parseInt(req.userId!);

  const tasks = await prisma.task.findMany({
    where: {
      userId: userId
    },
    orderBy: {
      id: 'desc'
    }
  });

  return res.status(200).json(
    new ApiResponse(200, tasks, "Tasks fetched successfully")
  );
});

export const createTask = asyncHandler(async (req: AuthRequest, res) => {
  const result = createTaskSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: result.error.format()
    });
  }

  const { title, description } = result.data;
  const userId = parseInt(req.userId!);

  const taskData: any = {
    title,
    userId: userId
  };

  if (description) {
    taskData.description = description;
  }

  const task = await prisma.task.create({
    data: taskData
  });

  return res.status(201).json(
    new ApiResponse(201, task, "Task created successfully")
  );
});

export const updateTask = asyncHandler(async (req: AuthRequest, res) => {
  const paramsResult = taskParamsSchema.safeParse(req.params);
  if (!paramsResult.success) {
    return res.status(400).json({
      error: "Invalid task ID"
    });
  }

  const bodyResult = updateTaskSchema.safeParse(req.body);
  if (!bodyResult.success) {
    return res.status(400).json({
      error: bodyResult.error.format()
    });
  }

  const { id } = paramsResult.data;
  const { title, description, completed } = bodyResult.data;
  const userId = parseInt(req.userId!);

  const task = await prisma.task.findFirst({
    where: {
      id: parseInt(id),
      userId: userId
    }
  });

  if (!task) {
    throw new ApiError(404, "Task not found or you don't have permission to update it");
  }

  const updatedTask = await prisma.task.update({
    where: {
      id: parseInt(id)
    },
    data: {
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(completed !== undefined && { completed })
    }
  });

  return res.status(200).json(
    new ApiResponse(200, updatedTask, "Task updated successfully")
  );
});

export const deleteTask = asyncHandler(async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = parseInt(req.userId!);

  const task = await prisma.task.findFirst({
    where: {
      id: parseInt(id),
      userId: userId
    }
  });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  await prisma.task.delete({
    where: {
      id: parseInt(id)
    }
  });

  return res.status(200).json(
    new ApiResponse(200, null, "Task deleted successfully")
  );
});