import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ClipboardText, Funnel } from '@phosphor-icons/react/dist/ssr';
import { Box, Flex, Heading, Text } from '@radix-ui/themes';
import { auth } from '@/auth';
import { MyPostsTable } from '@/components/MyPostsTable';
import { PostForm } from '@/components/PostForm';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { listMine, parseStatus } from '@/lib/my-posts';
import { createPostAction, resolvePostAction } from './actions';

export const metadata: Metadata = {
  title: 'Tin đăng của tôi',
  robots: { index: false },
};

export default async function MyPostsPage({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string | string[];
    limit?: string | string[];
  }>;
}) {
  const session = await auth();
  if (!session?.user?.email) {
    redirect('/login?callbackUrl=/my-posts');
  }

  const sp = await searchParams;
  const status = parseStatus(sp.status);
  const rawLimit = typeof sp.limit === 'string' ? Number(sp.limit) : NaN;
  const limit = Number.isInteger(rawLimit) && rawLimit > 0 ? rawLimit : 8;

  const { items, nextCursor, total } = listMine(
    session.user.email,
    status,
    0,
    limit
  );

  const nextHref = `/my-posts?${status ? `status=${status}&` : ''}limit=${limit + 8}`;

  return (
    <>
      <section className="ptit-page-header">
        <div className="ptit-container ptit-page-header-inner">
          <Flex direction="column" gap="1">
            <Heading as="h1" className="ptit-page-title" style={{ margin: 0 }}>
              Tin đăng của tôi
            </Heading>
            <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
              Đăng tin đồ thất lạc, nhặt được và theo dõi trạng thái kiểm duyệt.
            </Text>
          </Flex>

          <Text
            size="2"
            weight="medium"
            className="ptit-tnum"
            style={{ color: 'var(--ptit-ink-muted)' }}
          >
            Tài khoản: <span className="ptit-mono">{session.user.email}</span>
          </Text>
        </div>
      </section>

      <section className="ptit-band-tinted-grow">
        <div className="ptit-container">
          <div className="ptit-workbench-layout">
            {/* Left Sticky Create Form */}
            <aside className="ptit-sticky-rail">
              <PostForm action={createPostAction} />
            </aside>

            {/* Right Member Posts Workspace */}
            <Flex direction="column" gap="4">
              <Box className="ptit-card" p="4">
                <Flex
                  align="end"
                  justify="between"
                  gap="4"
                  wrap="wrap"
                >
                  <form
                    key={status ?? 'all'}
                    method="GET"
                    action="/my-posts"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      gap: '12px',
                      flexWrap: 'wrap',
                      flex: '1 1 320px',
                    }}
                  >
                    <div
                      className="ptit-field"
                      style={{ minWidth: '220px', flex: '0 1 260px' }}
                    >
                      <label className="ptit-label" htmlFor="filter-status">
                        Trạng thái
                      </label>
                      <CustomSelect
                        id="filter-status"
                        name="status"
                        defaultValue={status ?? ''}
                        options={[
                          { value: '', label: 'Tất cả' },
                          { value: 'pending', label: 'Chờ duyệt' },
                          { value: 'approved', label: 'Đang hiển thị' },
                          { value: 'hidden', label: 'Đã ẩn' },
                        ]}
                      />
                    </div>

                    <button type="submit" className="ptit-btn-primary">
                      <Funnel size={16} weight="bold" aria-hidden="true" />
                      <span>Lọc</span>
                    </button>
                  </form>

                  <Text
                    size="2"
                    weight="bold"
                    className="ptit-tnum"
                    style={{ color: 'var(--ptit-ink)', paddingBottom: '8px' }}
                  >
                    {`Hiển thị ${items.length} / ${total} tin`}
                  </Text>
                </Flex>
              </Box>

              {items.length === 0 ? (
                <Box className="ptit-card" p="7">
                  <Flex direction="column" align="center" gap="2">
                    <ClipboardText
                      size={28}
                      weight="regular"
                      color="var(--ptit-ink-muted)"
                      aria-hidden="true"
                    />
                    <Text size="3" weight="medium">
                      Chưa có tin đăng nào phù hợp
                    </Text>
                    <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
                      Hãy sử dụng biểu mẫu bên cạnh để tạo tin đăng mới hoặc đổi
                      bộ lọc trạng thái.
                    </Text>
                  </Flex>
                </Box>
              ) : (
                <MyPostsTable
                  posts={items}
                  resolveAction={resolvePostAction}
                />
              )}

              <Flex justify="center" pt="1">
                {nextCursor !== null ? (
                  <Link href={nextHref} className="ptit-btn-secondary">
                    Xem thêm
                  </Link>
                ) : (
                  <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
                    Đã hiển thị hết tin
                  </Text>
                )}
              </Flex>
            </Flex>
          </div>
        </div>
      </section>
    </>
  );
}
