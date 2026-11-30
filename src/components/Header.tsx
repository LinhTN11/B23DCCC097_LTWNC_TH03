'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  ClipboardText,
  House,
  ListBullets,
  MagnifyingGlass,
  ShieldCheck,
  SignIn,
  SignOut,
  UserCircle,
} from '@phosphor-icons/react';

export function Header() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const isHome = pathname === '/';
  const isPosts = pathname === '/posts' || pathname.startsWith('/posts/');
  const isMyPosts =
    pathname === '/my-posts' || pathname.startsWith('/my-posts/');
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
  const isLogin = pathname === '/login';

  return (
    <header className="ptit-header">
      <div className="ptit-container ptit-header-inner">
        <Link href="/" className="ptit-brand">
          <span className="ptit-brand-mark" aria-hidden="true">
            <MagnifyingGlass size={18} weight="bold" />
          </span>
          <span>PTIT Found</span>
        </Link>

        <nav className="ptit-nav" aria-label="Điều hướng chính">
          <Link
            href="/"
            className={
              isHome ? 'ptit-nav-link ptit-nav-link-active' : 'ptit-nav-link'
            }
            aria-current={isHome ? 'page' : undefined}
          >
            <House size={16} weight="regular" aria-hidden="true" />
            <span>Trang chủ</span>
          </Link>

          <Link
            href="/posts"
            className={
              isPosts ? 'ptit-nav-link ptit-nav-link-active' : 'ptit-nav-link'
            }
            aria-current={isPosts ? 'page' : undefined}
          >
            <ListBullets size={16} weight="regular" aria-hidden="true" />
            <span>Tin đăng</span>
          </Link>

          {status === 'authenticated' && session?.user ? (
            <>
              <Link
                href="/my-posts"
                className={
                  isMyPosts
                    ? 'ptit-nav-link ptit-nav-link-active'
                    : 'ptit-nav-link'
                }
                aria-current={isMyPosts ? 'page' : undefined}
              >
                <ClipboardText size={16} weight="regular" aria-hidden="true" />
                <span>Tin của tôi</span>
              </Link>

              {session.user.role === 'admin' ? (
                <Link
                  href="/admin"
                  className={
                    isAdmin
                      ? 'ptit-nav-link ptit-nav-link-active'
                      : 'ptit-nav-link'
                  }
                  aria-current={isAdmin ? 'page' : undefined}
                >
                  <ShieldCheck size={16} weight="regular" aria-hidden="true" />
                  <span>Quản trị</span>
                </Link>
              ) : null}

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '0 8px',
                  fontSize: '0.8125rem',
                  color: 'var(--ptit-ink-muted)',
                  whiteSpace: 'nowrap',
                }}
              >
                <UserCircle size={16} weight="regular" aria-hidden="true" />
                <span>
                  Xin chào, {session.user.name} ({session.user.role})
                </span>
              </span>

              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                className="ptit-btn-secondary"
                style={{ minHeight: '34px', padding: '6px 12px' }}
              >
                <SignOut size={16} weight="regular" aria-hidden="true" />
                <span>Đăng xuất</span>
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className={
                isLogin ? 'ptit-nav-link ptit-nav-link-active' : 'ptit-nav-link'
              }
              aria-current={isLogin ? 'page' : undefined}
            >
              <SignIn size={16} weight="regular" aria-hidden="true" />
              <span>Đăng nhập</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
