'use client';

import { useRef, useEffect } from 'react';
import { Todo } from '@/types/todo';

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const PRIORITY_STYLES = {
  high:   { bar: 'bg-rose-400',    badge: 'bg-rose-500/20 text-rose-300 border-rose-400/30',    label: '高' },
  medium: { bar: 'bg-amber-400',   badge: 'bg-amber-500/20 text-amber-300 border-amber-400/30', label: '中' },
  low:    { bar: 'bg-emerald-400', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30', label: '低' },
};

const CATEGORY_STYLES = {
  work:    { badge: 'bg-sky-500/20 text-sky-300 border-sky-400/30',       label: '仕事' },
  private: { badge: 'bg-violet-500/20 text-violet-300 border-violet-400/30', label: 'プライベート' },
  other:   { badge: 'bg-slate-500/20 text-slate-300 border-slate-400/30', label: 'その他' },
};

function formatDueDate(dateStr: string): { label: string; style: string } {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [y, m, d] = dateStr.split('-');
  const label = `${parseInt(m)}/${parseInt(d)}`;

  if (dateStr < today)  return { label: `${label} 期限切れ`, style: 'bg-red-500/20 text-red-300 border-red-400/30' };
  if (dateStr === today) return { label: `今日 ${label}`,    style: 'bg-orange-500/20 text-orange-300 border-orange-400/30' };
  if (dateStr === tomorrow) return { label: `明日 ${label}`, style: 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30' };
  return { label, style: 'bg-white/10 text-white/50 border-white/15' };
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  const checkRef = useRef<HTMLButtonElement>(null);
  const prevCompleted = useRef(todo.completed);

  useEffect(() => {
    if (todo.completed && !prevCompleted.current && checkRef.current) {
      checkRef.current.classList.remove('ripple');
      void checkRef.current.offsetWidth;
      checkRef.current.classList.add('ripple');
    }
    prevCompleted.current = todo.completed;
  }, [todo.completed]);

  const pStyle = PRIORITY_STYLES[todo.priority];
  const cStyle = CATEGORY_STYLES[todo.category];
  const due = todo.dueDate ? formatDueDate(todo.dueDate) : null;

  return (
    <div
      className={`todo-enter group flex items-stretch gap-0 rounded-2xl overflow-hidden shadow-md transition-all duration-300 ${
        todo.completed ? 'opacity-45' : 'hover:shadow-lg hover:shadow-blue-900/30'
      }`}
    >
      {/* Priority bar */}
      <div className={`w-1 shrink-0 ${pStyle.bar} ${todo.completed ? 'opacity-30' : ''}`} />

      <div className={`flex flex-1 items-center gap-3 px-4 py-3.5 transition-all duration-300 ${
        todo.completed ? 'bg-white/5 border border-l-0 border-white/10' : 'bg-white/10 border border-l-0 border-white/20 hover:bg-white/15'
      }`}>
        {/* Check button */}
        <button
          ref={checkRef}
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? '未完了に戻す' : '完了にする'}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
            todo.completed
              ? 'border-sky-400 bg-gradient-to-br from-sky-400 to-indigo-500 shadow-lg shadow-sky-500/30'
              : 'border-white/30 hover:border-sky-400 hover:shadow-md hover:shadow-sky-400/20'
          }`}
        >
          {todo.completed && (
            <svg className="check-bounce h-3 w-3 text-white" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium transition-all duration-300 truncate ${
            todo.completed ? 'line-through text-white/30' : 'text-white/90'
          }`}>
            {todo.text}
          </p>
          {/* Badges */}
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <span className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-xs font-medium ${cStyle.badge}`}>
              {cStyle.label}
            </span>
            <span className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-xs font-medium ${pStyle.badge}`}>
              優先度 {pStyle.label}
            </span>
            {due && (
              <span className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium ${due.style}`}>
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {due.label}
              </span>
            )}
          </div>
        </div>

        {/* Delete */}
        <button
          onClick={() => onDelete(todo.id)}
          aria-label="削除"
          className="opacity-0 group-hover:opacity-100 transition-all text-white/30 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-400/10"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
