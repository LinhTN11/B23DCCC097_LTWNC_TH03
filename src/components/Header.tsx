'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { House, ListBullets, MagnifyingGlass } from '@phosphor-icons/react';

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isPosts = pathname === '/posts' || pathname.startsWith('/posts/');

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
        </nav>
      </div>
    </header>
  );
}
