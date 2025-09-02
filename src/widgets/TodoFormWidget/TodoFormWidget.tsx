'use client';

import { useState } from 'react';

import { addTodo } from '@/src/entities/todo/model/slice';
import { useAppDispatch } from '@/src/shared/lib/redux';
import { Button } from '@/src/shared/ui/Button/Button';
import { Input } from '@/src/shared/ui/Input/Input';

import classes from './TodoFormWidget.module.scss';

export const TodoFormWidget = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [titleError, setTitleError] = useState('');
  const dispatch = useAppDispatch();
  const id = String(Math.random());

  const validateForm = () => {
    let isValid = true;
    setTitleError('');

    if (!title) {
      setTitleError('Это поле обязательно для заполнения');
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    dispatch(addTodo({ id, title, description }));
    setTitle('');
    setDescription('');
    setTitleError('');
  };

  return (
    <form className={classes.container} onSubmit={handleSubmit}>
      <span className={classes.title}>Добавить тудушку</span>
      <Input
        value={title}
        onChange={(value) => setTitle(value)}
        text="Название"
        error={titleError}
        type="text"
        className={classes.inputWrapper}
        required={true}
      />
      <Input
        value={description}
        onChange={(value) => setDescription(value)}
        text="Описание"
        type="text"
        className={classes.inputWrapper}
      />
      <Button className={classes.submitButton} type="submit" variant="primary">
        Создать
      </Button>
    </form>
  );
};
