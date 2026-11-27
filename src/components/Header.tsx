'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export function Header() {
  const { data: session, status } = useSession();
  const user = session?.user;

  return (
    <header
      style={{
        borderBottom: '1px solid #ccc',
        paddingBottom: '12px',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <nav style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Link href="/">Trang chủ</Link>
        <Link href="/posts">Tin đăng</Link>
        {user && <Link href="/my-posts">Tin của tôi</Link>}
        {user?.role === 'admin' && <Link href="/admin">Quản trị</Link>}
      </nav>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        {status === 'loading' ? null : user ? (
          <>
            <span>
              Xin chào, {user.name} ({user.role})
            </span>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/' })}
            >
              Đăng xuất
            </button>
          </>
        ) : (
          <Link href="/login">Đăng nhập</Link>
        )}
      </div>
    </header>
  );
}