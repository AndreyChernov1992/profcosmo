'use server';

import { setEmailToCookies } from './cookies';

export async function loginAction(email: string): Promise<boolean> {
  try {
    await setEmailToCookies(email);

    return true;
  } catch (error) {
    console.log('Ошибка авторизации:', error);
    return false;
  }
}

export async function registerAction(): Promise<boolean> {
  try {
    return true;
  } catch (error) {
    console.log('Ошибка регистрации:', error);
    return false;
  }
}
