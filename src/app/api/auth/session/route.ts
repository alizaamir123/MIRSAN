import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (isAdmin) {
    return NextResponse.json({ authenticated: true, role: 'admin' });
  }

  const cookieStore = await cookies();
  const raw = cookieStore.get('mirsan_user_session')?.value;
  if (raw) {
    try {
      const user = JSON.parse(raw);
      return NextResponse.json({ authenticated: true, role: 'user', user });
    } catch {
      // ignore
    }
  }

  return NextResponse.json({ authenticated: false });
}
