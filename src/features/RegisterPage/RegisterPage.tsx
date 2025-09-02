import PageWrapper from '@/src/shared/ui/PageWrapper/PageWrapper';
import { LoginWidget } from '@/src/widgets/LoginWidget/LoginWidget';

export default function RegisterPage() {
  return (
    <PageWrapper>
      <LoginWidget status="register" />
    </PageWrapper>
  );
}
