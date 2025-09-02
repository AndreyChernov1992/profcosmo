'use client';

import { Todo } from '@/src/entities/todo/lib/types';

import { TodoItem } from '../TodoItem/TodoItem';
import classes from './TodoListItems.module.scss';

interface TodoListItemsProps {
  paginatedTodos: Todo[];
  admin: boolean;
}

export const TodoListItems = ({
  paginatedTodos,
  admin,
}: TodoListItemsProps) => {
  if (paginatedTodos.length === 0) {
    return (
      <div className={classes.noTasks}>
        <p>Нет задач</p>
      </div>
    );
  }

  return (
    <ul className={classes.list}>
      {paginatedTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} admin={admin} />
      ))}
    </ul>
  );
};
