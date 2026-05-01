'use client';

import { useState, useMemo } from 'react';
import { TodoItem } from '@/components/TodoItem';
import { AddTodoForm } from '@/components/AddTodoForm';
import { CompletionMeter } from '@/components/CompletionMeter';
import { FilterBar } from '@/components/FilterBar';
import { KyleGuide } from '@/components/KyleGuide';
import { Todo, Priority, Category, SortKey } from '@/types/todo';

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortKey>('createdAt');

  const addTodo = (text: string, priority: Priority, category: Category, dueDate: string | null) => {
    setTodos((prev) => [
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
        priority,
        category,
        dueDate,
        createdAt: new Date(),
      },
      ...prev,
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const filtered = useMemo(() => {
    return todos
      .filter((t) => filterCategory === 'all' || t.category === filterCategory)
      .filter((t) => filterPriority === 'all' || t.priority === filterPriority);
  }, [todos, filterCategory, filterPriority]);

  const sortFn = (a: Todo, b: Todo) => {
    if (sortBy === 'dueDate') {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    }
    if (sortBy === 'priority') {
      return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  };

  const activeTodos = filtered.filter((t) => !t.completed).sort(sortFn);
  const completedTodos = filtered.filter((t) => t.completed).sort(sortFn);

  const allCompleted = todos.filter((t) => t.completed);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 flex items-start justify-center pt-12 pb-24 px-4">
      <div className="w-full max-w-md space-y-4">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white tracking-tight drop-shadow-lg">
            やること
          </h1>
          <p className="mt-1 text-sm text-sky-300/70">
            {todos.length === 0
              ? 'タスクを追加してみましょう'
              : allCompleted.length === todos.length
              ? 'すべて完了しました！'
              : `${todos.filter((t) => !t.completed).length}件のタスクが残っています`}
          </p>
        </div>

        {/* Completion Meter */}
        {todos.length > 0 && (
          <div className="flex justify-center">
            <CompletionMeter total={todos.length} completed={allCompleted.length} />
          </div>
        )}

        {/* Filter bar */}
        {todos.length > 0 && (
          <FilterBar
            filterCategory={filterCategory}
            filterPriority={filterPriority}
            sortBy={sortBy}
            onCategoryChange={setFilterCategory}
            onPriorityChange={setFilterPriority}
            onSortChange={setSortBy}
          />
        )}

        {/* Add form */}
        <AddTodoForm onAdd={addTodo} />

        {/* Task list */}
        {(activeTodos.length > 0 || completedTodos.length > 0) && (
          <div className="space-y-2">
            {activeTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
            ))}

            {completedTodos.length > 0 && (
              <>
                {activeTodos.length > 0 && (
                  <div className="pt-2 pb-1 flex items-center gap-3">
                    <div className="flex-1 h-px bg-white/10" />
                    <span className="text-xs text-sky-300/40 font-medium">完了済み</span>
                    <div className="flex-1 h-px bg-white/10" />
                  </div>
                )}
                {completedTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
                ))}
              </>
            )}
          </div>
        )}

        {/* Empty state for filters */}
        {todos.length > 0 && activeTodos.length === 0 && completedTodos.length === 0 && (
          <p className="text-center text-sm text-white/30 py-8">
            該当するタスクがありません
          </p>
        )}
      </div>

      {/* Kyle guide character */}
      <KyleGuide todos={todos} />
    </main>
  );
}
