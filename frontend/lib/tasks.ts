import api from './api';
import { Task, TaskFilters, CreateTaskData, UpdateTaskData, TaskStats } from '@/types';

export const tasksService = {
  async getTasks(filters: TaskFilters = {}) {
    const params = new URLSearchParams();
    if (filters.status) params.set('status', filters.status);
    if (filters.priority) params.set('priority', filters.priority);
    if (filters.search) params.set('search', filters.search);
    if (filters.page) params.set('page', String(filters.page));
    if (filters.limit) params.set('limit', String(filters.limit));
    if (filters.sortBy) params.set('sortBy', filters.sortBy);
    if (filters.sortOrder) params.set('sortOrder', filters.sortOrder);

    const res = await api.get(`/tasks?${params.toString()}`);
    return res.data;
  },

  async getTask(id: string): Promise<Task> {
    const res = await api.get(`/tasks/${id}`);
    return res.data.data as Task;
  },

  async createTask(data: CreateTaskData): Promise<Task> {
    const res = await api.post('/tasks', data);
    return res.data.data as Task;
  },

  async updateTask(id: string, data: UpdateTaskData): Promise<Task> {
    const res = await api.patch(`/tasks/${id}`, data);
    return res.data.data as Task;
  },

  async deleteTask(id: string): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },

  async toggleTask(id: string): Promise<Task> {
    const res = await api.patch(`/tasks/${id}/toggle`);
    return res.data.data as Task;
  },

  async getStats(): Promise<TaskStats> {
    const res = await api.get('/tasks/stats');
    return res.data.data as TaskStats;
  },
};
