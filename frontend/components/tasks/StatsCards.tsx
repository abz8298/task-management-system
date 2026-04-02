'use client';

import { TaskStats } from '@/types';
import { CheckCircle2, Clock, Loader2, ListTodo } from 'lucide-react';

interface Props {
  stats: TaskStats | null;
}

export default function StatsCards({ stats }: Props) {
  const cards = [
    { label: 'Total Tasks', value: stats?.total ?? 0, icon: ListTodo, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' },
    { label: 'Pending', value: stats?.pending ?? 0, icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
    { label: 'In Progress', value: stats?.inProgress ?? 0, icon: Loader2, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    { label: 'Completed', value: stats?.completed ?? 0, icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(({ label, value, icon: Icon, color, bg }) => (
        <div key={label} className={`bg-slate-800/60 border ${bg} rounded-xl p-4`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">{label}</span>
            <Icon className={`w-5 h-5 ${color}`} />
          </div>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
      ))}
    </div>
  );
}
