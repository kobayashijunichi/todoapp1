'use client';

import { Category, Priority, SortKey } from '@/types/todo';

type Props = {
  filterCategory: Category | 'all';
  filterPriority: Priority | 'all';
  sortBy: SortKey;
  onCategoryChange: (v: Category | 'all') => void;
  onPriorityChange: (v: Priority | 'all') => void;
  onSortChange: (v: SortKey) => void;
};

const CATEGORIES: { value: Category | 'all'; label: string }[] = [
  { value: 'all',     label: 'すべて' },
  { value: 'work',    label: '仕事' },
  { value: 'private', label: 'プライベート' },
  { value: 'other',   label: 'その他' },
];

const PRIORITIES: { value: Priority | 'all'; label: string }[] = [
  { value: 'all',    label: 'すべて' },
  { value: 'high',   label: '高' },
  { value: 'medium', label: '中' },
  { value: 'low',    label: '低' },
];

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'createdAt', label: '作成日' },
  { value: 'dueDate',   label: '締切日' },
  { value: 'priority',  label: '優先度' },
];

export function FilterBar({ filterCategory, filterPriority, sortBy, onCategoryChange, onPriorityChange, onSortChange }: Props) {
  return (
    <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
      {/* Category tabs */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-white/30 w-10 shrink-0">分類</span>
        <div className="flex gap-1 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => onCategoryChange(c.value)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                filterCategory === c.value
                  ? 'bg-sky-500/40 text-sky-200 border border-sky-400/40'
                  : 'text-white/40 hover:text-white/70 border border-transparent hover:border-white/10'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-px bg-white/8" />

      {/* Priority filter + Sort */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/30 w-10 shrink-0">優先度</span>
          <div className="flex gap-1">
            {PRIORITIES.map((p) => (
              <button
                key={p.value}
                onClick={() => onPriorityChange(p.value)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                  filterPriority === p.value
                    ? 'bg-indigo-500/40 text-indigo-200 border border-indigo-400/40'
                    : 'text-white/40 hover:text-white/70 border border-transparent hover:border-white/10'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-white/30">並び替え</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-white/70 outline-none transition-all focus:border-sky-400/60 [color-scheme:dark]"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
