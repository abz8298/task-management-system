'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useTasks } from '@/hooks/useTasks';
import { Task, CreateTaskData } from '@/types';
import Navbar from '@/components/layout/Navbar';
import StatsCards from '@/components/tasks/StatsCards';
import TaskFiltersBar from '@/components/tasks/TaskFiltersBar';
import TaskCard from '@/components/tasks/TaskCard';
import TaskModal from '@/components/tasks/TaskModal';
import DeleteModal from '@/components/tasks/DeleteModal';
import Pagination from '@/components/tasks/Pagination';
import { Plus, ClipboardList } from 'lucide-react';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const {
    tasks, stats, pagination, loading, filters,
    fetchTasks, fetchStats, createTask, updateTask, deleteTask, toggleTask,
    updateFilters, goToPage,
  } = useTasks();

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetchTasks();
      fetchStats();
    }
  }, [user]);

  const handleSubmit = async (data: CreateTaskData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, data);
      } else {
        await createTask(data);
      }
      setEditingTask(null);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || 'Failed to save task');
      throw err;
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await toggleTask(id);
    } catch {
      toast.error('Failed to toggle task');
    }
  };

  const handleDelete = async () => {
    if (!deletingTaskId) return;
    try {
      await deleteTask(deletingTaskId);
    } catch {
      toast.error('Failed to delete task');
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">My Tasks</h1>
            <p className="text-slate-400 text-sm mt-0.5">Welcome back, {user.name}!</p>
          </div>
          <button
            onClick={() => { setEditingTask(null); setShowModal(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition shadow-lg shadow-indigo-500/20 text-sm"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Task</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>

        {/* Stats */}
        <StatsCards stats={stats} />

        {/* Filters */}
        <TaskFiltersBar filters={filters} onFilterChange={updateFilters} />

        {/* Task List */}
        <div>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ClipboardList className="w-8 h-8 text-slate-600" />
              </div>
              <h3 className="text-white font-medium text-lg mb-1">No tasks found</h3>
              <p className="text-slate-400 text-sm mb-6">
                {filters.search || filters.status || filters.priority
                  ? 'Try adjusting your filters'
                  : 'Create your first task to get started'}
              </p>
              {!filters.search && !filters.status && !filters.priority && (
                <button
                  onClick={() => { setEditingTask(null); setShowModal(true); }}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-medium transition"
                >
                  Create Task
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onEdit={(t) => { setEditingTask(t); setShowModal(true); }}
                  onDelete={(id) => setDeletingTaskId(id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <Pagination pagination={pagination} onPageChange={goToPage} />
        )}
      </main>

      {/* Modals */}
      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={() => { setShowModal(false); setEditingTask(null); }}
          onSubmit={handleSubmit}
        />
      )}

      {deletingTaskId && (
        <DeleteModal
          onConfirm={handleDelete}
          onClose={() => setDeletingTaskId(null)}
        />
      )}
    </div>
  );
}
