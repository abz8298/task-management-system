'use client';

import { Task } from '@/types';
import { format } from 'date-fns';
import { Check, Pencil, Trash2, Calendar, Circle, AlertCircle, ArrowUpCircle } from 'lucide-react';

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const statusConfig = {
  PENDING: { label: 'Pending', className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  IN_PROGRESS: { label: 'In Progress', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  COMPLETED: { label: 'Completed', className: 'bg-green-500/20 text-green-400 border-green-500/30' },
};

const priorityConfig = {
  LOW: { label: 'Low', icon: Circle, className: 'text-slate-400' },
  MEDIUM: { label: 'Medium', icon: ArrowUpCircle, className: 'text-yellow-400' },
  HIGH: { label: 'High', icon: AlertCircle, className: 'text-red-400' },
};

export default function TaskCard({ task, onToggle, onEdit, onDelete }: Props) {
  const status = statusConfig[task.status];
  const priority = priorityConfig[task.priority];
  const PriorityIcon = priority.icon;
  const isCompleted = task.status === 'COMPLETED';

  return (
    <div className={`bg-slate-800/60 border rounded-xl p-4 transition hover:border-slate-600 group ${isCompleted ? 'border-slate-700/30 opacity-75' : 'border-slate-700/50'}`}>
      <div className="flex items-start gap-3">
        {/* Toggle checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition ${isCompleted ? 'bg-green-500 border-green-500' : 'border-slate-500 hover:border-indigo-400'}`}
        >
          {isCompleted && <Check className="w-3 h-3 text-white" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-semibold text-sm leading-snug truncate ${isCompleted ? 'line-through text-slate-500' : 'text-white'}`}>
              {task.title}
            </h3>
            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition flex-shrink-0">
              <button
                onClick={() => onEdit(task)}
                className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {task.description && (
            <p className="text-slate-400 text-xs mt-1 line-clamp-2">{task.description}</p>
          )}

          {/* Footer */}
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${status.className}`}>
              {status.label}
            </span>
            <span className={`inline-flex items-center gap-1 text-xs ${priority.className}`}>
              <PriorityIcon className="w-3 h-3" />
              {priority.label}
            </span>
            {task.dueDate && (
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <Calendar className="w-3 h-3" />
                {format(new Date(task.dueDate), 'MMM d, yyyy')}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
