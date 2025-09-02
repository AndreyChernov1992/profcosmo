'use client';

import { useEffect } from 'react';

import { fetchTodos } from '@/src/entities/todo/model/slice';
import { FilterControls } from '@/src/features/todo/ui/TodoList/FilterControls/FilterControls';
import { TodoList } from '@/src/features/todo/ui/TodoList/TodoList/TodoList';
import { useAppDispatch, useAppSelector } from '@/src/shared/lib/redux';
import { isAdmin } from '@/src/shared/lib/usersUtils';

import classes from './TodoListWidget.module.scss';

interface TodoListWidgetProps {
  cookieEmail: string;
}

export const TodoListWidget = ({ cookieEmail }: TodoListWidgetProps) => {
  const todos = useAppSelector((state) => state.todos);
  const users = useAppSelector((state) => state.users);
  const admin = isAdmin(users, cookieEmail);
  const dispatch = useAppDispatch();
  // Всего разочек не удержался :D
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <section className={classes.wrapper}>
      <FilterControls />
      <TodoList todos={todos} admin={admin} />
    </section>
  );
};
