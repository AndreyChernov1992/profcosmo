import { configureStore } from '@reduxjs/toolkit';

import { Todo } from '@/src/entities/todo/lib/types';
import todosReducer from '@/src/entities/todo/model/slice';
import { User } from '@/src/entities/user/lib/types';
import usersReducer from '@/src/entities/user/model/slice';

import { loadState, saveState } from './localStorage';

export interface RootState {
  todos: Todo[];
  users: User[];
}

export const makeStore = () => {
  const preloadedState = loadState() as RootState;
  const store = configureStore({
    reducer: {
      todos: todosReducer,
      users: usersReducer,
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ['persist/PERSIST'],
        },
      }),
    devTools: process.env.NODE_ENV !== 'production',
  });

  store.subscribe(() => {
    saveState(store.getState());
  });

  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
