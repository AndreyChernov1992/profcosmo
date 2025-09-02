'use client';

import { toggleRole } from '@/src/entities/user/model/slice';
import { useAppDispatch, useAppSelector } from '@/src/shared/lib/redux';
import { findUserByEmail, isAdmin } from '@/src/shared/lib/usersUtils';
import { Select, SelectOption } from '@/src/shared/ui/Select/Select';

import classes from './UsersListWidget.module.scss';

export const UsersListWidget = ({ cookieEmail }: { cookieEmail: string }) => {
  const users = useAppSelector((state) => state.users);
  const currentUser = findUserByEmail(users, cookieEmail);
  const admin = isAdmin(users, cookieEmail || '');
  const dispatch = useAppDispatch();
  console.log(users);

  const changeRole = (id: string) => {
    dispatch(toggleRole({ id, admin }));
  };

  const roleOptions: SelectOption[] = [
    { value: 'user', label: 'User' },
    { value: 'admin', label: 'Admin' },
  ];

  return (
    <section className={classes.wrapper}>
      <span className={classes.title}>Список пользователей</span>
      <ul className={classes.list}>
        {users.map((item) => (
          <li key={item.id} className={classes.item}>
            <span className={classes.email}>{item.email}</span>
            <div className={classes.select}>
              <Select
                options={roleOptions}
                value={item.role}
                onChange={() => changeRole(item.id)}
                disabled={!admin || item.email === currentUser?.email}
                className={classes.roleSelect}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
