import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Check, CheckCircle, EyeSlash } from '@phosphor-icons/react/dist/ssr';
import { Badge, Box, Flex, Heading, Text } from '@radix-ui/themes';
import { auth } from '@/auth';
import { db } from '@/lib/db';
import { formatDate } from '@/lib/format';
import { can } from '@/lib/permissions';
import { moderatePost } from './actions';

export const metadata: Metadata = {
  title: 'Kiểm duyệt tin đăng',
  robots: { index: false },
};

export default async function AdminPage() {
  const session = await auth();
  if (!can(session?.user?.role, 'post:moderate')) {
    redirect('/forbidden');
  }

  const pendingPosts = db.posts.filter((p) => p.status === 'pending');
  const pendingCount = pendingPosts.length;
  const approvedCount = db.posts.filter((p) => p.status === 'approved').length;
  const hiddenCount = db.posts.filter((p) => p.status === 'hidden').length;

  return (
    <>
      <section className="ptit-page-header">
        <div className="ptit-container ptit-page-header-inner">
          <Flex direction="column" gap="1">
            <Heading as="h1" className="ptit-page-title" style={{ margin: 0 }}>
              Kiểm duyệt tin đăng
            </Heading>
            <Text
              size="2"
              weight="medium"
              className="ptit-tnum"
              style={{ color: 'var(--ptit-ink-muted)' }}
            >
              {`Chờ duyệt: ${pendingCount} | Đang hiển thị: ${approvedCount} | Đã ẩn: ${hiddenCount}`}
            </Text>
          </Flex>

          <div className="ptit-kpi-strip" aria-label="Thống kê kiểm duyệt">
            <div className="ptit-kpi-item">
              <Text size="1" style={{ color: 'var(--ptit-ink-muted)' }}>
                Chờ duyệt
              </Text>
              <Text
                size="4"
                weight="bold"
                className="ptit-tnum"
                style={{ color: 'var(--ptit-accent)' }}
              >
                {pendingCount}
              </Text>
            </div>
            <div className="ptit-kpi-item">
              <Text size="1" style={{ color: 'var(--ptit-ink-muted)' }}>
                Đang hiển thị
              </Text>
              <Text
                size="4"
                weight="bold"
                className="ptit-tnum"
                style={{ color: 'var(--ptit-ink)' }}
              >
                {approvedCount}
              </Text>
            </div>
            <div className="ptit-kpi-item">
              <Text size="1" style={{ color: 'var(--ptit-ink-muted)' }}>
                Đã ẩn
              </Text>
              <Text
                size="4"
                weight="bold"
                className="ptit-tnum"
                style={{ color: 'var(--ptit-ink-muted)' }}
              >
                {hiddenCount}
              </Text>
            </div>
          </div>
        </div>
      </section>

      <section className="ptit-band-tinted-grow">
        <div className="ptit-container">
          {pendingPosts.length === 0 ? (
            <Box className="ptit-card" p="7">
              <Flex direction="column" align="center" gap="2">
                <CheckCircle
                  size={28}
                  weight="regular"
                  color="var(--ptit-ink-muted)"
                  aria-hidden="true"
                />
                <Text size="3" weight="medium">
                  Hiện không có tin nào chờ duyệt
                </Text>
                <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
                  Tất cả tin đăng mới đã được xử lý.
                </Text>
              </Flex>
            </Box>
          ) : (
            <div className="ptit-table-wrap">
              <table className="ptit-table">
                <thead>
                  <tr>
                    <th scope="col">Tiêu đề</th>
                    <th scope="col">Loại tin</th>
                    <th scope="col">Ngày</th>
                    <th scope="col">Email người đăng</th>
                    <th scope="col">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingPosts.map((post) => (
                    <tr key={post.id}>
                      <td>
                        <Flex direction="column" gap="1">
                          <Text
                            weight="bold"
                            style={{ color: 'var(--ptit-ink)' }}
                          >
                            {post.title}
                          </Text>
                          <Text
                            size="1"
                            style={{ color: 'var(--ptit-ink-muted)' }}
                          >
                            {post.place} · {post.category}
                          </Text>
                        </Flex>
                      </td>
                      <td>
                        <Badge
                          color={post.kind === 'Thất lạc' ? 'ruby' : 'teal'}
                          variant="soft"
                        >
                          {post.kind}
                        </Badge>
                      </td>
                      <td className="ptit-mono">{formatDate(post.date)}</td>
                      <td className="ptit-mono">{post.authorEmail}</td>
                      <td>
                        <Flex gap="2" wrap="nowrap">
                          <form
                            action={moderatePost.bind(null, post.id, 'approved')}
                          >
                            <button type="submit" className="ptit-btn-primary">
                              <Check
                                size={15}
                                weight="bold"
                                aria-hidden="true"
                              />
                              <span>Duyệt</span>
                            </button>
                          </form>
                          <form
                            action={moderatePost.bind(null, post.id, 'hidden')}
                          >
                            <button
                              type="submit"
                              className="ptit-btn-secondary"
                            >
                              <EyeSlash
                                size={15}
                                weight="regular"
                                aria-hidden="true"
                              />
                              <span>Ẩn</span>
                            </button>
                          </form>
                        </Flex>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
