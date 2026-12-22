import { cookies } from 'next/headers';

const ADMIN_COOKIE = 'mirsan_admin_session';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'mirsan123';
const SESSION_TOKEN = Buffer.from(`mirsan:${ADMIN_PASSWORD}`).toString('base64');

export function verifyPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  return token === SESSION_TOKEN;
}

export function getAdminCookieConfig() {
  return {
    name: ADMIN_COOKIE,
    value: SESSION_TOKEN,
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  };
}

export function getAdminCookieName() {
  return ADMIN_COOKIE;
}
