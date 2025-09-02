export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole;
}

export type UserRole = 'admin' | 'user';
