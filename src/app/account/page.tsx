'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, User as UserIcon } from 'lucide-react';

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/session')
      .then((r) => r.json())
      .then((data) => {
        if (!data.authenticated) {
          router.replace('/login');
        } else if (data.role === 'admin') {
          router.replace('/admin');
        } else {
          setUser(data.user);
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  if (loading || !user) {
    return <div className="p-16 text-center text-sm text-neutral-500">Loading account...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="border border-neutral-200 p-8 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center">
            <UserIcon className="w-6 h-6 text-neutral-700" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              MIRSAN Member
            </p>
            <h1 className="font-serif-display text-2xl font-semibold text-neutral-900">
              {user.name}
            </h1>
            <p className="text-sm text-neutral-600">{user.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/shop"
            className="px-5 py-2.5 bg-neutral-950 text-white text-xs uppercase tracking-wider"
          >
            Shop Bottoms
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-300 text-xs uppercase tracking-wider hover:border-neutral-900"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
