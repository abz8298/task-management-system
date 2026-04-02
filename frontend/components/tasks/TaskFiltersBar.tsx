'use client';

import { useState, useEffect } from 'react';
import { TaskFilters, TaskStatus, Priority } from '@/types';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface Props {
  filters: TaskFilters;
  onFilterChange: (f: Partial<TaskFilters>) => void;
}

export default function TaskFiltersBar({ filters, onFilterChange }: Props) {
  const [search, setSearch] = useState(filters.search || '');

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search !== filters.search) {
        onFilterChange({ search });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const statusOptions: { label: string; value: TaskStatus | '' }[] = [
    { label: 'All Status', value: '' },
    { label: 'Pending', value: 'PENDING' },
    { label: 'In Progress', value: 'IN_PROGRESS' },
    { label: 'Completed', value: 'COMPLETED' },
  ];

  const priorityOptions: { label: string; value: Priority | '' }[] = [
    { label: 'All Priority', value: '' },
    { label: 'High', value: 'HIGH' },
    { label: 'Medium', value: 'MEDIUM' },
    { label: 'Low', value: 'LOW' },
  ];

  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-9 py-2.5 bg-slate-900/70 border border-slate-600 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
          {search && (
            <button
              onClick={() => { setSearch(''); onFilterChange({ search: '' }); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex gap-3">
          {/* Status filter */}
          <select
            value={filters.status || ''}
            onChange={(e) => onFilterChange({ status: e.target.value as TaskStatus | '' })}
            className="px-3 py-2.5 bg-slate-900/70 border border-slate-600 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          >
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          {/* Priority filter */}
          <select
            value={filters.priority || ''}
            onChange={(e) => onFilterChange({ priority: e.target.value as Priority | '' })}
            className="px-3 py-2.5 bg-slate-900/70 border border-slate-600 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          >
            {priorityOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          {/* Clear */}
          {(filters.status || filters.priority || filters.search) && (
            <button
              onClick={() => { setSearch(''); onFilterChange({ status: '', priority: '', search: '' }); }}
              className="px-3 py-2.5 text-slate-400 hover:text-white border border-slate-600 rounded-lg hover:bg-slate-700 transition text-sm flex items-center gap-1"
            >
              <SlidersHorizontal className="w-4 h-4" /> Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
