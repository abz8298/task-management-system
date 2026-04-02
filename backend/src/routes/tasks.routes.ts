import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
  toggleTask,
  getTaskStats,
} from '../controllers/tasks.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';

const router = Router();

// All task routes require authentication
router.use(authenticate);

const taskStatusValues = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];
const priorityValues = ['LOW', 'MEDIUM', 'HIGH'];

// GET /tasks/stats
router.get('/stats', getTaskStats);

// GET /tasks
router.get('/', getTasks);

// POST /tasks
router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 255 }).withMessage('Title max 255 chars'),
    body('description').optional().trim().isLength({ max: 1000 }).withMessage('Description max 1000 chars'),
    body('status').optional().isIn(taskStatusValues).withMessage('Invalid status'),
    body('priority').optional().isIn(priorityValues).withMessage('Invalid priority'),
    body('dueDate').optional().isISO8601().withMessage('Invalid date format'),
  ],
  validate,
  createTask
);

// GET /tasks/:id
router.get(
  '/:id',
  [param('id').notEmpty().withMessage('Task ID is required')],
  validate,
  getTask
);

// PATCH /tasks/:id
router.patch(
  '/:id',
  [
    param('id').notEmpty().withMessage('Task ID is required'),
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty').isLength({ max: 255 }),
    body('description').optional().trim().isLength({ max: 1000 }),
    body('status').optional().isIn(taskStatusValues).withMessage('Invalid status'),
    body('priority').optional().isIn(priorityValues).withMessage('Invalid priority'),
    body('dueDate').optional().isISO8601().withMessage('Invalid date format'),
  ],
  validate,
  updateTask
);

// DELETE /tasks/:id
router.delete(
  '/:id',
  [param('id').notEmpty().withMessage('Task ID is required')],
  validate,
  deleteTask
);

// PATCH /tasks/:id/toggle
router.patch(
  '/:id/toggle',
  [param('id').notEmpty().withMessage('Task ID is required')],
  validate,
  toggleTask
);

export default router;
