'use client';

import { useState, FormEvent } from 'react';
import { Priority, Category } from '@/types/todo';

type Props = {
  onAdd: (text: string, priority: Priority, category: Category, dueDate: string | null) => void;
};

const CATEGORIES: { value: Category; label: string; color: string }[] = [
  { value: 'work',    label: '仕事',       color: 'bg-sky-500/30 border-sky-400/50 text-sky-200' },
  { value: 'private', label: 'プライベート', color: 'bg-violet-500/30 border-violet-400/50 text-violet-200' },
  { value: 'other',   label: 'その他',      color: 'bg-slate-500/30 border-slate-400/50 text-slate-200' },
];

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'high',   label: '高', color: 'bg-rose-500/30 border-rose-400/50 text-rose-200' },
  { value: 'medium', label: '中', color: 'bg-amber-500/30 border-amber-400/50 text-amber-200' },
  { value: 'low',    label: '低', color: 'bg-emerald-500/30 border-emerald-400/50 text-emerald-200' },
];

export function AddTodoForm({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('work');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority, category, dueDate || null);
    setText('');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm space-y-3">
      {/* Text + Submit */}
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="新しいタスクを入力..."
          className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-sky-400/60 focus:bg-white/15 focus:ring-2 focus:ring-sky-400/20"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:from-sky-400 hover:to-indigo-400 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          追加
        </button>
      </div>

      {/* Options row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Category */}
        <div className="flex gap-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setCategory(c.value)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                category === c.value
                  ? c.color + ' scale-105'
                  : 'border-white/10 bg-white/5 text-white/40 hover:text-white/70'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="h-4 w-px bg-white/15" />

        {/* Priority */}
        <div className="flex gap-1">
          {PRIORITIES.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPriority(p.value)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                priority === p.value
                  ? p.color + ' scale-105'
                  : 'border-white/10 bg-white/5 text-white/40 hover:text-white/70'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="h-4 w-px bg-white/15" />

        {/* Due date */}
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-white/70 outline-none transition-all focus:border-sky-400/60 [color-scheme:dark]"
        />
      </div>
    </form>
  );
}
