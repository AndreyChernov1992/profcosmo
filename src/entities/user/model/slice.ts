import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { loginAction, registerAction } from '@/src/shared/lib/usersActions';

import { User } from '../lib/types';

export const register = createAsyncThunk(
  'users/registerUser',
  async (userData: User) => {
    try {
      const response = await registerAction();

      if (!response) {
        throw new Error('Ошибка регистрации');
      }

      return userData;
    } catch (error) {
      console.log(error);
    }
  }
);

export const login = createAsyncThunk(
  'users/loginUser',
  async (userData: Pick<User, 'email'>) => {
    try {
      const response = await loginAction(userData.email);

      if (!response) {
        throw new Error('Ошибка авторизации');
      }

      return userData;
    } catch (error) {
      console.log(error);
    }
  }
);

const initialState: User[] = [
  { id: '1', email: 'admin@admin.ru', password: '12345', role: 'admin' },
];

const usersSlice = createSlice({
  name: 'users',
  initialState: initialState,
  reducers: {
    resetUserState: () => initialState,
    toggleRole: (
      state,
      action: PayloadAction<{ id: string; admin: boolean }>
    ) => {
      const { id, admin } = action.payload;

      const user = state.find((user) => user.id === id);

      if (user && admin) {
        user.role = user.role === 'admin' ? 'user' : 'admin';
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(register.fulfilled, (state, action) => {
      if (action.payload !== undefined) {
        state.push(action.payload);
      }
    });
  },
});

export const { resetUserState, toggleRole } = usersSlice.actions;
export default usersSlice.reducer;
