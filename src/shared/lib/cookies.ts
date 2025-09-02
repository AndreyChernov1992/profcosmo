import { cookies } from 'next/headers';

export async function getEmailFromCookies(): Promise<string> {
  const cookieStore = await cookies();
  const cookieEmail =
    cookieStore.get(process.env.NEXT_PUBLIC_EMAIL || '')?.value || '';

  return cookieEmail;
}

export async function setEmailToCookies(email: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(process.env.NEXT_PUBLIC_EMAIL || 'email', email, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
  });
}
