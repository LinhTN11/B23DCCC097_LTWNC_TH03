'use client';

import { useOptimistic, useState } from 'react';
import Link from 'next/link';
import { CheckCircle, WarningCircle } from '@phosphor-icons/react';
import { Badge } from '@radix-ui/themes';
import { formatDate } from '@/lib/format';
import type { Post } from '@/types';

function renderStatusBadge(post: Post) {
  if (post.resolved) {
    return (
      <Badge color="indigo" variant="soft">
        Đã nhận lại
      </Badge>
    );
  }
  switch (post.status) {
    case 'pending':
      return (
        <Badge color="amber" variant="soft">
          Chờ duyệt
        </Badge>
      );
    case 'approved':
      return (
        <Badge color="grass" variant="soft">
          Đang hiển thị
        </Badge>
      );
    case 'hidden':
      return (
        <Badge color="gray" variant="soft">
          Đã ẩn
        </Badge>
      );
  }
}

export function MyPostsTable({
  posts,
  resolveAction,
}: {
  posts: Post[];
  resolveAction: (id: number) => Promise<void>;
}) {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [optimisticPosts, addOptimisticResolved] = useOptimistic<Post[], number>(
    posts,
    (state, resolvedId) =>
      state.map((p) => (p.id === resolvedId ? { ...p, resolved: true } : p))
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {errorMsg ? (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 12px',
            borderRadius: '4px',
            backgroundColor: '#FEF2F2',
            border: '1px solid #FECACA',
            color: 'var(--ptit-error)',
            fontSize: '0.875rem',
            fontWeight: 500,
          }}
        >
          <WarningCircle size={18} weight="regular" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      <div className="ptit-table-wrap">
        <table className="ptit-table">
          <thead>
            <tr>
              <th scope="col">Tiêu đề</th>
              <th scope="col">Ngày</th>
              <th scope="col">Trạng thái</th>
              <th scope="col">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {optimisticPosts.map((post) => (
              <tr key={post.id}>
                <td>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                    }}
                  >
                    {post.status === 'approved' && !post.resolved ? (
                      <Link
                        href={`/posts/${post.id}`}
                        className="ptit-table-link"
                      >
                        {post.title}
                      </Link>
                    ) : (
                      <span
                        style={{
                          fontWeight: 600,
                          color: 'var(--ptit-ink)',
                        }}
                      >
                        {post.title}
                      </span>
                    )}
                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--ptit-ink-muted)',
                      }}
                    >
                      {post.kind} · {post.place}
                    </span>
                  </div>
                </td>
                <td className="ptit-mono">{formatDate(post.date)}</td>
                <td>{renderStatusBadge(post)}</td>
                <td>
                  {post.status === 'approved' && !post.resolved ? (
                    <form
                      action={async () => {
                        setErrorMsg(null);
                        addOptimisticResolved(post.id);
                        try {
                          await resolveAction(post.id);
                        } catch {
                          setErrorMsg(
                            'Không thể đánh dấu đã nhận lại. Vui lòng thử lại.'
                          );
                        }
                      }}
                    >
                      <button type="submit" className="ptit-btn-secondary">
                        <CheckCircle
                          size={15}
                          weight="regular"
                          aria-hidden="true"
                        />
                        <span>Đánh dấu đã nhận lại</span>
                      </button>
                    </form>
                  ) : (
                    <span
                      style={{
                        fontSize: '0.875rem',
                        color: 'var(--ptit-ink-muted)',
                      }}
                    >
                      —
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
