'use client';

import cn from 'classnames';

import { Todo } from '@/src/entities/todo/lib/types';
import { toggleTodo } from '@/src/entities/todo/model/slice';
import { useAppDispatch } from '@/src/shared/lib/redux';
import { Input } from '@/src/shared/ui/Input/Input';

import classes from './TodoItem.module.scss';

interface TodoItemProps {
  todo: Todo;
  admin: boolean;
}

export const TodoItem = ({ todo, admin }: TodoItemProps) => {
  const dispatch = useAppDispatch();

  const toggleCheckbox = () => {
    if (!admin) return;
    dispatch(toggleTodo({ id: todo.id, isAdmin: admin }));
  };

  return (
    <li className={classes.item}>
      <Input
        type="checkbox"
        disabled={!admin}
        checked={todo.status === 'finished'}
        onCheckedChange={toggleCheckbox}
        className={classes.checkbox}
      />
      <div
        className={cn(
          classes.content,
          todo.status === 'finished' && classes.content__finished
        )}
      >
        <span className={classes.title}>{todo.title}</span>
        <span className={classes.description}>{todo.description}</span>
        <span className={classes.date}>{todo.createdAt}</span>
      </div>
    </li>
  );
};
