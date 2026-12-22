import { NextResponse } from 'next/server';
import { getAdminCookieConfig, verifyPassword } from '@/lib/auth';
import { findUserByEmail } from '@/lib/db';

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@mirsan.pk').toLowerCase();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    // Check if logging in with Admin credentials
    if (email === ADMIN_EMAIL && verifyPassword(password)) {
      const res = NextResponse.json({ role: 'admin', redirect: '/admin' });
      res.cookies.set(getAdminCookieConfig());
      return res;
    }

    // Otherwise check regular user account
    const user = await findUserByEmail(email);
    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      role: 'user',
      redirect: '/account',
      user: { id: user.id, name: user.name, email: user.email },
    });
    res.cookies.set(
      'mirsan_user_session',
      JSON.stringify({ id: user.id, name: user.name, email: user.email }),
      {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      }
    );
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
