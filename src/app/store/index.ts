import { configureStore } from '@reduxjs/toolkit';

import todosReducer from '@/src/entities/todo/model/slice';
import usersReducer from '@/src/entities/user/model/slice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      todos: todosReducer,
      users: usersReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ['persist/PERSIST'],
        },
      }),
    devTools: process.env.NODE_ENV !== 'production',
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
