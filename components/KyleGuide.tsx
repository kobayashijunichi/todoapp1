'use client';

import { useState } from 'react';
import { Todo } from '@/types/todo';

type Props = {
  todos: Todo[];
};

function getKyleMessage(todos: Todo[]): string {
  const active = todos.filter((t) => !t.completed);

  if (todos.length === 0) {
    return 'やあ！ぼくカイル！タスクを追加して、一緒にがんばろう！';
  }
  if (active.length === 0) {
    return 'やったー！全部完了だ！キミって最高だね！';
  }

  const today = new Date().toISOString().split('T')[0];
  const overdue = active.filter((t) => t.dueDate && t.dueDate < today);
  if (overdue.length > 0) {
    return `期限切れのタスクが${overdue.length}件あるよ！早めに片付けよう！`;
  }

  const dueToday = active.filter((t) => t.dueDate === today);
  if (dueToday.length > 0) {
    return `今日が締切のタスクが${dueToday.length}件！一緒にがんばろう！`;
  }

  const highPriority = active.filter((t) => t.priority === 'high');
  if (highPriority.length > 0) {
    return `優先度「高」が${highPriority.length}件あるよ。先に片付けよう！`;
  }

  const messages = [
    `残り${active.length}件！ひとつずつやっていこう！`,
    'いいペースだよ！この調子！',
    'タスクをこなすキミを応援してるよ！',
  ];
  return messages[todos.length % messages.length];
}

export function KyleGuide({ todos }: Props) {
  const [isOpen, setIsOpen] = useState(true);
  const message = getKyleMessage(todos);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="todo-enter flex max-w-[220px] flex-col gap-1 rounded-2xl rounded-br-sm border border-sky-400/30 bg-blue-950/90 px-4 py-3 shadow-xl shadow-blue-900/40 backdrop-blur-md">
          <p className="text-xs font-semibold text-sky-300">カイルくん</p>
          <p className="text-xs leading-relaxed text-white/80">{message}</p>
        </div>
      )}

      {/* Dolphin button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-label="カイルくんの吹き出しを切り替え"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-sky-400/40 bg-gradient-to-br from-sky-500 to-indigo-600 shadow-lg shadow-sky-500/30 transition-all hover:scale-110 hover:shadow-sky-400/50 active:scale-95"
      >
        <KyleDolphinSvg />
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white shadow">
            !
          </span>
        )}
      </button>
    </div>
  );
}

function KyleDolphinSvg() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
      {/* Tail */}
      <path d="M36 26 Q44 18 41 14 Q43 22 40 26 Q43 30 41 38 Q44 34 36 26Z" fill="#bae6fd" />
      {/* Body */}
      <ellipse cx="22" cy="26" rx="18" ry="10" fill="#7dd3fc" />
      {/* Belly */}
      <ellipse cx="20" cy="29" rx="11" ry="5.5" fill="#e0f2fe" />
      {/* Dorsal fin */}
      <path d="M20 16 Q26 6 32 18" fill="#38bdf8" stroke="#38bdf8" strokeLinejoin="round" />
      {/* Eye */}
      <circle cx="8" cy="24" r="2.5" fill="#0c4a6e" />
      <circle cx="7.3" cy="23.3" r="0.8" fill="white" />
      {/* Smile */}
      <path d="M4 28 Q7 32 11 29" stroke="#0369a1" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      {/* Blowhole */}
      <ellipse cx="17" cy="16.5" rx="2.5" ry="1.2" fill="#38bdf8" />
    </svg>
  );
}
