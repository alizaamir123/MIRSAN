import { NextResponse } from 'next/server';
import { getAdminCookieConfig, verifyPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = String(body?.password || '');

    if (!verifyPassword(password)) {
      return NextResponse.json({ error: 'Invalid admin password' }, { status: 401 });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set(getAdminCookieConfig());
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
