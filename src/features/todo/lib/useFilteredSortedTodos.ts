'use client';

import { Todo } from '@/src/entities/todo/lib/types';
import { compareDates } from '@/src/shared/lib/dateUtils';

import { useQueryState } from '../../../shared/lib/useQueryState';

export const useFilteredSortedTodos = (todos: Todo[]) => {
  const [search] = useQueryState('search', '');
  const [status] = useQueryState('status', 'all');
  const [sort] = useQueryState('sort', 'desc');

  let filtered = todos;

  if (search) {
    filtered = filtered.filter(
      (todo) =>
        todo.title.toLowerCase().includes(search.toLowerCase()) ||
        (todo.description &&
          todo.description.toLowerCase().includes(search.toLowerCase()))
    );
  }

  if (status !== 'all') {
    filtered = filtered.filter((todo) =>
      status === 'finished'
        ? todo.status === 'finished'
        : todo.status !== 'finished'
    );
  }

  filtered = [...filtered].sort((a, b) => {
    return compareDates(a.createdAt, b.createdAt, sort as 'asc' | 'desc');
  });

  return filtered;
};
