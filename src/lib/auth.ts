
'use server';

import { cookies } from 'next/headers';
import type { User } from './definitions';

const MOCK_USER: User = { id: '1', email: 'admin@example.com', name: 'Admin' };
const MOCK_PASSWORD = 'password';

export async function getSession(): Promise<User | null> {
  const session = cookies().get('session')?.value;
  if (!session) return null;
  
  try {
    const parsedSession = JSON.parse(session);
    // In a real app, you'd verify a session token. Here, we just trust the cookie content.
    if (parsedSession.id === MOCK_USER.id) {
        return MOCK_USER;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function login(formData: FormData): Promise<{ success: boolean; message: string }> {
  const email = formData.get('email');
  const password = formData.get('password');

  if (email === MOCK_USER.email && password === MOCK_PASSWORD) {
    cookies().set('session', JSON.stringify(MOCK_USER), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // One week
      path: '/',
    });
    return { success: true, message: 'Login successful' };
  }

  return { success: false, message: 'Invalid email or password' };
}

export async function logout() {
  cookies().delete('session');
}
