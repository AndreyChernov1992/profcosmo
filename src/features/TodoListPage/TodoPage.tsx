import { getEmailFromCookies } from '@/src/shared/lib/cookies';
import PageWrapper from '@/src/shared/ui/PageWrapper/PageWrapper';
import { TodoFormWidget } from '@/src/widgets/TodoFormWidget/TodoFormWidget';
import { TodoListWidget } from '@/src/widgets/TodoListWidget/TodoListWidget';

import classes from './TodoPage.module.scss';

export default async function TodoList() {
  const cookieEmail = await getEmailFromCookies();
  return (
    <PageWrapper
      className={classes.wrapper}
      containerClassName={classes.container}
    >
      <TodoListWidget cookieEmail={cookieEmail} />
      <TodoFormWidget />
    </PageWrapper>
  );
}
