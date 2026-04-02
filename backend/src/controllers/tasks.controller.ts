import { Response } from 'express';
import prisma from '../utils/prisma';

// Enums (mirrors Prisma schema)
const TaskStatus = { PENDING: 'PENDING', IN_PROGRESS: 'IN_PROGRESS', COMPLETED: 'COMPLETED' } as const;
type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];
const Priority = { LOW: 'LOW', MEDIUM: 'MEDIUM', HIGH: 'HIGH' } as const;
type Priority = typeof Priority[keyof typeof Priority];
import { successResponse, errorResponse, paginatedResponse } from '../utils/response';
import { AuthRequest, PaginationQuery } from '../types';

// GET /tasks
export async function getTasks(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const {
      page = '1',
      limit = '10',
      status,
      search,
      priority,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query as PaginationQuery;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Build filter conditions
    const where: any = { userId };

    if (status && Object.values(TaskStatus).includes(status as TaskStatus)) {
      where.status = status as TaskStatus;
    }

    if (priority && Object.values(Priority).includes(priority as Priority)) {
      where.priority = priority as Priority;
    }

    if (search && search.trim()) {
      where.OR = [
        { title: { contains: search.trim(), mode: 'insensitive' } },
        { description: { contains: search.trim(), mode: 'insensitive' } },
      ];
    }

    // Validate sort fields
    const allowedSortFields = ['createdAt', 'updatedAt', 'title', 'dueDate', 'priority'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortDirection = sortOrder === 'asc' ? 'asc' : 'desc';

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { [sortField]: sortDirection },
      }),
      prisma.task.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limitNum);

    paginatedResponse(res, tasks, { total, page: pageNum, limit: limitNum, totalPages });
  } catch (error) {
    console.error('GetTasks error:', error);
    errorResponse(res, 'Failed to fetch tasks', 500);
  }
}

// POST /tasks
export async function createTask(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { title, description, status, priority, dueDate } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description: description || null,
        status: status || TaskStatus.PENDING,
        priority: priority || Priority.MEDIUM,
        dueDate: dueDate ? new Date(dueDate) : null,
        userId,
      },
    });

    successResponse(res, task, 'Task created successfully', 201);
  } catch (error) {
    console.error('CreateTask error:', error);
    errorResponse(res, 'Failed to create task', 500);
  }
}

// GET /tasks/:id
export async function getTask(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const task = await prisma.task.findFirst({ where: { id, userId } });

    if (!task) {
      errorResponse(res, 'Task not found', 404);
      return;
    }

    successResponse(res, task, 'Task fetched successfully');
  } catch (error) {
    console.error('GetTask error:', error);
    errorResponse(res, 'Failed to fetch task', 500);
  }
}

// PATCH /tasks/:id
export async function updateTask(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const existingTask = await prisma.task.findFirst({ where: { id, userId } });
    if (!existingTask) {
      errorResponse(res, 'Task not found', 404);
      return;
    }

    const { title, description, status, priority, dueDate } = req.body;

    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate ? new Date(dueDate) : null;

    const task = await prisma.task.update({
      where: { id },
      data: updateData,
    });

    successResponse(res, task, 'Task updated successfully');
  } catch (error) {
    console.error('UpdateTask error:', error);
    errorResponse(res, 'Failed to update task', 500);
  }
}

// DELETE /tasks/:id
export async function deleteTask(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const existingTask = await prisma.task.findFirst({ where: { id, userId } });
    if (!existingTask) {
      errorResponse(res, 'Task not found', 404);
      return;
    }

    await prisma.task.delete({ where: { id } });

    successResponse(res, null, 'Task deleted successfully');
  } catch (error) {
    console.error('DeleteTask error:', error);
    errorResponse(res, 'Failed to delete task', 500);
  }
}

// PATCH /tasks/:id/toggle
export async function toggleTask(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const existingTask = await prisma.task.findFirst({ where: { id, userId } });
    if (!existingTask) {
      errorResponse(res, 'Task not found', 404);
      return;
    }

    // Toggle: PENDING/IN_PROGRESS -> COMPLETED, COMPLETED -> PENDING
    const newStatus =
      existingTask.status === TaskStatus.COMPLETED
        ? TaskStatus.PENDING
        : TaskStatus.COMPLETED;

    const task = await prisma.task.update({
      where: { id },
      data: { status: newStatus },
    });

    successResponse(res, task, `Task marked as ${newStatus.toLowerCase().replace('_', ' ')}`);
  } catch (error) {
    console.error('ToggleTask error:', error);
    errorResponse(res, 'Failed to toggle task', 500);
  }
}

// GET /tasks/stats
export async function getTaskStats(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;

    const [total, pending, inProgress, completed] = await Promise.all([
      prisma.task.count({ where: { userId } }),
      prisma.task.count({ where: { userId, status: TaskStatus.PENDING } }),
      prisma.task.count({ where: { userId, status: TaskStatus.IN_PROGRESS } }),
      prisma.task.count({ where: { userId, status: TaskStatus.COMPLETED } }),
    ]);

    successResponse(
      res,
      { total, pending, inProgress, completed },
      'Stats fetched successfully'
    );
  } catch (error) {
    console.error('GetTaskStats error:', error);
    errorResponse(res, 'Failed to fetch stats', 500);
  }
}
