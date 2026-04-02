import { Response } from 'express';

export function successResponse(
  res: Response,
  data: unknown,
  message = 'Success',
  statusCode = 200
) {
  return res.status(statusCode).json({ success: true, message, data });
}

export function errorResponse(
  res: Response,
  message = 'Something went wrong',
  statusCode = 500,
  errors?: unknown
) {
  const body: Record<string, unknown> = { success: false, message };
  if (errors !== undefined) body['errors'] = errors;
  return res.status(statusCode).json(body);
}

export function paginatedResponse(
  res: Response,
  data: unknown,
  pagination: { total: number; page: number; limit: number; totalPages: number },
  message = 'Success'
) {
  return res.status(200).json({ success: true, message, data, pagination });
}
