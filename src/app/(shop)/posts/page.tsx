import type { Metadata } from 'next';
import Link from 'next/link';
import { Funnel, MagnifyingGlass } from '@phosphor-icons/react/dist/ssr';
import { Badge, Box, Flex, Heading, Text } from '@radix-ui/themes';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { KINDS, PLACES } from '@/data/posts';
import { formatDate } from '@/lib/format';
import {
  formatTimeHHMMSS,
  getPublicPosts,
  parsePostsFilter,
} from '@/lib/posts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Tin đăng',
  description:
    'Tra cứu, tìm kiếm và lọc danh sách tin đồ thất lạc, nhặt được tại PTIT.',
};

export default async function PostsPage({
  searchParams,
}: PageProps<'/posts'>) {
  const rawParams = await searchParams;
  const filter = parsePostsFilter(rawParams);
  const posts = await getPublicPosts(filter);
  const renderedAt = formatTimeHHMMSS();

  const filterKey = `${filter.q ?? ''}|${filter.kind ?? ''}|${filter.place ?? ''}|${filter.sort ?? ''}`;
  const hasActiveFilter = Boolean(
    filter.q || filter.kind || filter.place || filter.sort
  );

  return (
    <>
      <section className="ptit-page-header">
        <div className="ptit-container ptit-page-header-inner">
          <Flex direction="column" gap="1">
            <Heading as="h1" className="ptit-page-title" style={{ margin: 0 }}>
              Danh sách tin đăng
            </Heading>
            <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
              Tra cứu các tin đồ thất lạc và nhặt được đã được kiểm duyệt công
              khai.
            </Text>
          </Flex>

          <Flex align="center" gap="4" wrap="wrap">
            <Text
              size="2"
              weight="bold"
              className="ptit-tnum"
              style={{ color: 'var(--ptit-ink)' }}
            >
              Có {posts.length} tin đang hiển thị
            </Text>
            <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
              Render lúc: <span className="ptit-mono">{renderedAt}</span>
            </Text>
          </Flex>
        </div>
      </section>

      <section className="ptit-band-tinted-grow">
        <div className="ptit-container">
          <div className="ptit-catalog-layout">
            {/* Sticky Left Filter Rail */}
            <aside className="ptit-sticky-rail">
              <Box className="ptit-card" p="4">
                <form key={filterKey} method="GET" action="/posts">
                  <Flex direction="column" gap="4">
                    <Text
                      size="2"
                      weight="bold"
                      style={{ color: 'var(--ptit-ink)' }}
                    >
                      Bộ lọc tra cứu
                    </Text>

                    <div className="ptit-field">
                      <label className="ptit-label" htmlFor="filter-q">
                        Tìm kiếm
                      </label>
                      <div className="ptit-input-icon-wrap">
                        <span className="ptit-input-icon" aria-hidden="true">
                          <MagnifyingGlass size={16} weight="regular" />
                        </span>
                        <input
                          id="filter-q"
                          name="q"
                          type="search"
                          className="ptit-input ptit-input-with-icon"
                          defaultValue={filter.q ?? ''}
                          placeholder="Tên đồ vật cần tìm..."
                        />
                      </div>
                    </div>

                    <div className="ptit-field">
                      <label className="ptit-label" htmlFor="filter-kind">
                        Loại tin
                      </label>
                      <CustomSelect
                        id="filter-kind"
                        name="kind"
                        defaultValue={filter.kind ?? ''}
                        options={[
                          { value: '', label: 'Tất cả' },
                          ...KINDS.map((kind) => ({
                            value: kind,
                            label: kind,
                          })),
                        ]}
                      />
                    </div>

                    <div className="ptit-field">
                      <label className="ptit-label" htmlFor="filter-place">
                        Địa điểm
                      </label>
                      <CustomSelect
                        id="filter-place"
                        name="place"
                        defaultValue={filter.place ?? ''}
                        options={[
                          { value: '', label: 'Tất cả' },
                          ...PLACES.map((place) => ({
                            value: place,
                            label: place,
                          })),
                        ]}
                      />
                    </div>

                    <div className="ptit-field">
                      <label className="ptit-label" htmlFor="filter-sort">
                        Sắp xếp
                      </label>
                      <CustomSelect
                        id="filter-sort"
                        name="sort"
                        defaultValue={filter.sort ?? ''}
                        options={[
                          { value: '', label: 'Mặc định' },
                          { value: 'date-desc', label: 'Mới nhất' },
                          { value: 'date-asc', label: 'Cũ nhất' },
                        ]}
                      />
                    </div>

                    <Flex direction="column" gap="2" pt="1">
                      <button
                        type="submit"
                        className="ptit-btn-primary"
                        style={{ width: '100%' }}
                      >
                        <Funnel size={16} weight="bold" aria-hidden="true" />
                        <span>Lọc</span>
                      </button>

                      {hasActiveFilter ? (
                        <Link
                          href="/posts"
                          className="ptit-btn-secondary"
                          style={{ width: '100%' }}
                        >
                          Đặt lại bộ lọc
                        </Link>
                      ) : null}
                    </Flex>
                  </Flex>
                </form>
              </Box>
            </aside>

            {/* Fluid Wide Data Table */}
            <div>
              {posts.length === 0 ? (
                <Box className="ptit-card" p="7">
                  <Flex direction="column" align="center" gap="3">
                    <MagnifyingGlass
                      size={28}
                      weight="regular"
                      color="var(--ptit-ink-muted)"
                      aria-hidden="true"
                    />
                    <Text size="3" weight="medium">
                      Không có tin nào phù hợp
                    </Text>
                    <Link href="/posts" className="ptit-btn-secondary">
                      Xóa bộ lọc
                    </Link>
                  </Flex>
                </Box>
              ) : (
                <div className="ptit-table-wrap">
                  <table className="ptit-table">
                    <thead>
                      <tr>
                        <th scope="col">Tiêu đề</th>
                        <th scope="col">Loại tin</th>
                        <th scope="col">Danh mục</th>
                        <th scope="col">Địa điểm</th>
                        <th scope="col">Ngày</th>
                      </tr>
                    </thead>
                    <tbody>
                      {posts.map((post) => (
                        <tr key={post.id}>
                          <td>
                            <Link
                              href={`/posts/${post.id}`}
                              className="ptit-table-link"
                            >
                              {post.title}
                            </Link>
                          </td>
                          <td>
                            <Badge
                              color={post.kind === 'Thất lạc' ? 'ruby' : 'teal'}
                              variant="soft"
                            >
                              {post.kind}
                            </Badge>
                          </td>
                          <td style={{ color: 'var(--ptit-ink-muted)' }}>
                            {post.category}
                          </td>
                          <td>{post.place}</td>
                          <td className="ptit-mono">{formatDate(post.date)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
