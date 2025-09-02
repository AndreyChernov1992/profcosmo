import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { addTodoAction, fetchTodosAction } from '@/src/shared/lib/todoActions';

import { Todo } from '../lib/types';

const initialState: Todo[] = [];

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await fetchTodosAction();
  if (response === false) {
    throw new Error('Не получилось получить тудушки');
  }
  return response;
});

export const addTodo = createAsyncThunk(
  'todos/addTodo',
  async ({
    id,
    title,
    description,
  }: Pick<Todo, 'id' | 'title' | 'description'>) => {
    const response = await addTodoAction({ id, title, description });
    if (!response) {
      throw new Error('Не получилось добавить тудушку');
    }
    return response;
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    clearTodos: () => {
      return [];
    },
    toggleTodo: (
      state,
      action: PayloadAction<{ id: string; isAdmin: boolean }>
    ) => {
      const { id, isAdmin } = action.payload;
      const todo = state.find((todo) => todo.id === id);

      if (!todo) return;

      if (todo.status === 'unfinished') {
        todo.status = 'finished';
      } else if (todo.status === 'finished' && isAdmin) {
        todo.status = 'unfinished';
      } else if (todo.status === 'finished' && !isAdmin) {
        console.warn('Только админ может возвращать задачи в "unfinished"');
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.fulfilled, (state, action) => {
      if (action.payload !== undefined) {
        return action.payload;
      }
    });
    builder.addCase(addTodo.fulfilled, (state, action) => {
      state.push(action.payload);
    });
  },
});

export const { clearTodos, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;
