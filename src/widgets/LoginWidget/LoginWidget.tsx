'use client';

import cn from 'classnames';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { login, register } from '@/src/entities/user/model/slice';
import { routes } from '@/src/shared/constants/routes';
import { useAppDispatch, useAppSelector } from '@/src/shared/lib/redux';
import { findUserByEmail } from '@/src/shared/lib/usersUtils';
import { Button } from '@/src/shared/ui/Button/Button';
import { Input } from '@/src/shared/ui/Input/Input';

import classes from './LoginWidget.module.scss';

interface LoginWidgetProps {
  status: 'login' | 'register';
  cookieEmail?: string;
}

// Можно было бы использовать useForm() из react-hook-form или Formik,
// но, как я понял, нужна база.
export const LoginWidget = ({ status }: LoginWidgetProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const router = useRouter();
  const userId = String(Math.floor(Math.random() * 1000));
  const users = useAppSelector((state) => state.users);
  const dispatch = useAppDispatch();

  const validateForm = () => {
    let isValid = true;
    setEmailError('');
    setPasswordError('');
    setLoginError('');
    setRegisterError('');

    if (!email) {
      setEmailError('Это поле обязательно для заполнения');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Это поле обязательно для заполнения');
      isValid = false;
    }

    return isValid;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = findUserByEmail(users, email);

    if (!validateForm()) return;

    try {
      if (status === 'register') {
        if (user) {
          setRegisterError('Пользователь с таким Email уже существует');
          return;
        }
        await dispatch(
          register({ id: userId, email, password, role: 'user' })
        ).unwrap();
        router.push(routes.login);
      } else {
        if (!user || user.password !== password) {
          setLoginError('Неверный email или пароль');
          return;
        }
        await dispatch(login({ email })).unwrap();
        router.push(routes.todos);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form className={classes.container} onSubmit={handleSubmit}>
      <span className={classes.title}>Войти</span>
      <div className={classes.descriptionWrapper}>
        <span className={classes.description}>
          {status === 'register' ? 'Уже есть аккаунт?' : 'Новый пользователь?'}
        </span>
        <Link
          className={classes.registerLink}
          href={status === 'register' ? routes.register : routes.login}
        >
          {status === 'register' ? ' Войти' : ' Зарегистрироваться'}
        </Link>
      </div>
      <div
        className={cn(
          classes.errorWrapper,
          (loginError || registerError) && classes.errorWrapper_active
        )}
      >
        {loginError && (
          <span
            className={cn(
              classes.loginError,
              loginError && classes.loginError_active
            )}
          >
            {loginError}
          </span>
        )}
        {registerError && (
          <span
            className={cn(
              classes.registerError,
              registerError && classes.registerError_active
            )}
          >
            {registerError}
          </span>
        )}
      </div>
      <Input
        value={email}
        onChange={(value) => setEmail(value)}
        text="Email"
        error={emailError}
        type="email"
        required={true}
      />
      <Input
        value={password}
        onChange={(value) => setPassword(value)}
        text="Пароль"
        error={passwordError}
        type="password"
        required={true}
      />
      <Button className={classes.submitButton} type="submit" variant="primary">
        {status === 'register' ? 'Зарегистрироваться' : 'Войти'}
      </Button>
    </form>
  );
};
