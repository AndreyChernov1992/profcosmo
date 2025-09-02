import { User } from '@/src/entities/user/lib/types';

export const findUserByEmail = (
  users: User[],
  email: string | undefined | null
): User | undefined => {
  if (!email) return undefined;

  return users.find((item) => item.email.toLowerCase() === email.toLowerCase());
};

export const isAdmin = (users: User[], email: string): boolean => {
  const user = findUserByEmail(users, email);
  return user?.role === 'admin';
};
