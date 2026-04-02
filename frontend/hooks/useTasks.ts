'use client';

import { useState, useCallback } from 'react';
import { Task, TaskFilters, CreateTaskData, UpdateTaskData, TaskStats, PaginationInfo } from '@/types';
import { tasksService } from '@/lib/tasks';
import toast from 'react-hot-toast';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<TaskFilters>({ page: 1, limit: 10 });

  const fetchTasks = useCallback(async (newFilters?: TaskFilters) => {
    setLoading(true);
    try {
      const f = newFilters ?? filters;
      const res = await tasksService.getTasks(f);
      setTasks(res.data);
      setPagination(res.pagination);
    } catch {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const s = await tasksService.getStats();
      setStats(s);
    } catch {
      // silent
    }
  }, []);

  const createTask = async (data: CreateTaskData) => {
    const task = await tasksService.createTask(data);
    toast.success('Task created!');
    await fetchTasks();
    await fetchStats();
    return task;
  };

  const updateTask = async (id: string, data: UpdateTaskData) => {
    const task = await tasksService.updateTask(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
    toast.success('Task updated!');
    await fetchStats();
    return task;
  };

  const deleteTask = async (id: string) => {
    await tasksService.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast.success('Task deleted!');
    await fetchStats();
  };

  const toggleTask = async (id: string) => {
    const task = await tasksService.toggleTask(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
    toast.success(`Task marked as ${task.status.toLowerCase().replace('_', ' ')}`);
    await fetchStats();
    return task;
  };

  const updateFilters = (newFilters: Partial<TaskFilters>) => {
    const updated = { ...filters, ...newFilters, page: 1 };
    setFilters(updated);
    fetchTasks(updated);
  };

  const goToPage = (page: number) => {
    const updated = { ...filters, page };
    setFilters(updated);
    fetchTasks(updated);
  };

  return {
    tasks, stats, pagination, loading, filters,
    fetchTasks, fetchStats, createTask, updateTask, deleteTask, toggleTask,
    updateFilters, goToPage,
  };
}
