import { getEmailFromCookies } from '@/src/shared/lib/cookies';
import PageWrapper from '@/src/shared/ui/PageWrapper/PageWrapper';
import { UsersListWidget } from '@/src/widgets/UsersListWidget/UsersListWidget';

import classes from './UsersPage.module.scss';

export default async function UsersPage() {
  const cookieEmail = await getEmailFromCookies();
  return (
    <PageWrapper containerClassName={classes.container}>
      <UsersListWidget cookieEmail={cookieEmail} />
    </PageWrapper>
  );
}
