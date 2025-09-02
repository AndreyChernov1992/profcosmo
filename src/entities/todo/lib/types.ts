export interface Todo {
  id: string;
  title: string;
  description: string;
  status: 'finished' | 'unfinished';
  createdAt: string;
}

export type CreateTodoData = Omit<Todo, 'id' | 'createdAt'>;
