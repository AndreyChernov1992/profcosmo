'use client';

import { Todo } from '@/src/entities/todo/lib/types';
import { useFilteredSortedTodos } from '@/src/features/todo/lib/useFilteredSortedTodos';
import { useQueryState } from '@/src/shared/lib/useQueryState';
import { Pagination } from '@/src/shared/ui/Pagination/Pagination';

import { TodoItem } from '../TodoItem/TodoItem';
import classes from './TodoList.module.scss';

interface TodoListProps {
  todos: Todo[];
  admin: boolean;
  itemsPerPage?: number;
}

export const TodoList = ({ todos, admin, itemsPerPage = 6 }: TodoListProps) => {
  const [page] = useQueryState('page', '1');
  const currentPage = parseInt(page, 10);

  const filteredTodos = useFilteredSortedTodos(todos);
  const totalPages = Math.ceil(filteredTodos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTodos = filteredTodos.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  if (todos.length === 0) return <div>Нет тудушек</div>;

  return (
    <div className={classes.wrapper}>
      <span className={classes.title}>Список тудушек</span>
      <div className={classes.todoList}>
        {paginatedTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} admin={admin} />
        ))}
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
};
