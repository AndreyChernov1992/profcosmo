import PageWrapper from '@/src/shared/ui/PageWrapper/PageWrapper';
import { LoginWidget } from '@/src/widgets/LoginWidget/LoginWidget';

export default function LoginPage() {
  return (
    <PageWrapper>
      <LoginWidget status="login" />
    </PageWrapper>
  );
}
