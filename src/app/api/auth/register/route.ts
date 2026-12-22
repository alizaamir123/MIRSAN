import { NextResponse } from 'next/server';
import { createUser, findUserByEmail } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!name || !email || password.length < 4) {
      return NextResponse.json(
        { error: 'Name, valid email, and password (min 4 chars) are required.' },
        { status: 400 }
      );
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const user = await createUser({ name, email, password });

    const res = NextResponse.json(
      { user: { id: user.id, name: user.name, email: user.email, role: 'user' } },
      { status: 201 }
    );
    res.cookies.set('mirsan_user_session', JSON.stringify({ id: user.id, name: user.name, email: user.email }), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (error) {
    console.error('POST /api/auth/register error:', error);
    return NextResponse.json({ error: 'Failed to create account' }, { status: 500 });
  }
}
