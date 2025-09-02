import { Todo } from '@/src/entities/todo/lib/types';

export const findTodoById = (todos: Todo[], id: string): Todo | undefined => {
  return todos.find((item) => item.id === id);
};
