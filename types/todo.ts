export type Priority = 'high' | 'medium' | 'low';
export type Category = 'work' | 'private' | 'other';

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate: string | null;
  createdAt: Date;
};

export type SortKey = 'createdAt' | 'dueDate' | 'priority';
