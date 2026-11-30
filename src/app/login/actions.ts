'use server';

import { AuthError } from 'next-auth';
import { signIn } from '@/auth';

export interface LoginFormState {
  error?: string;
}

function getSafeCallbackUrl(raw: FormDataEntryValue | null): string {
  if (typeof raw === 'string' && raw.startsWith('/') && !raw.startsWith('//')) {
    return raw;
  }
  return '/my-posts';
}

export async function loginAction(
  _prevState: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  const email = formData.get('email');
  const password = formData.get('password');
  const safeCallbackUrl = getSafeCallbackUrl(formData.get('callbackUrl'));

  try {
    await signIn('credentials', {
      email: typeof email === 'string' ? email : '',
      password: typeof password === 'string' ? password : '',
      redirectTo: safeCallbackUrl,
    });
    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'Email hoặc mật khẩu không đúng' };
    }
    throw error;
  }
}
