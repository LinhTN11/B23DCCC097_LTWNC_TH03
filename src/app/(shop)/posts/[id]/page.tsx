import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CaretRight } from '@phosphor-icons/react/dist/ssr';
import { Badge, Box, DataList, Flex, Heading, Text } from '@radix-ui/themes';
import { formatDate } from '@/lib/format';
import {
  formatTimeHHMMSS,
  getPublicPostById,
  getPublicPostsImmediate,
} from '@/lib/posts';

export const revalidate = 30;

export function generateStaticParams() {
  return getPublicPostsImmediate()
    .slice(0, 10)
    .map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<'/posts/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const post = await getPublicPostById(Number(id));

  if (!post) {
    return {};
  }

  const title = `${post.title} – ${post.place}`;

  return {
    title,
    description: post.description,
    openGraph: {
      title,
      description: post.description,
    },
  };
}

export default async function PostDetailPage({
  params,
}: PageProps<'/posts/[id]'>) {
  const { id } = await params;
  const post = await getPublicPostById(Number(id));

  if (!post) {
    notFound();
  }

  const updatedAt = formatTimeHHMMSS();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Trang chủ',
        item: 'http://localhost:3000',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tin đăng',
        item: 'http://localhost:3000/posts',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `http://localhost:3000/posts/${post.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="ptit-page-header">
        <div className="ptit-container">
          <Flex direction="column" gap="3">
            <nav className="ptit-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Trang chủ</Link>
              <CaretRight size={14} weight="regular" aria-hidden="true" />
              <Link href="/posts">Tin đăng</Link>
              <CaretRight size={14} weight="regular" aria-hidden="true" />
              <Text
                size="2"
                weight="medium"
                style={{ color: 'var(--ptit-ink)' }}
              >
                {post.title}
              </Text>
            </nav>

            <div className="ptit-page-header-inner">
              <Flex direction="column" gap="2">
                <Flex align="center" gap="3" wrap="wrap">
                  <Badge
                    color={post.kind === 'Thất lạc' ? 'ruby' : 'teal'}
                    variant="soft"
                  >
                    {post.kind}
                  </Badge>
                  <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
                    Mã tin{' '}
                    <span className="ptit-mono">
                      #{String(post.id).padStart(3, '0')}
                    </span>
                  </Text>
                </Flex>

                <Heading
                  as="h1"
                  className="ptit-page-title"
                  style={{ margin: 0 }}
                >
                  {post.title}
                </Heading>
              </Flex>

              <Link href="/posts" className="ptit-btn-secondary">
                <ArrowLeft size={16} weight="regular" aria-hidden="true" />
                <span>Quay lại danh sách</span>
              </Link>
            </div>
          </Flex>
        </div>
      </section>

      <section className="ptit-band-tinted-grow">
        <div className="ptit-container">
          <div className="ptit-detail-grid">
            <Box className="ptit-card" p="6">
              <Flex direction="column" gap="4">
                <Text
                  size="2"
                  weight="bold"
                  style={{ color: 'var(--ptit-ink)' }}
                >
                  Nội dung chi tiết
                </Text>

                <Text
                  as="p"
                  size="3"
                  style={{
                    color: 'var(--ptit-ink)',
                    whiteSpace: 'pre-line',
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {post.description}
                </Text>

                {post.imageUrl ? (
                  <Box mt="2">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      width={800}
                      height={500}
                      unoptimized
                      className="ptit-detail-image"
                    />
                  </Box>
                ) : null}
              </Flex>
            </Box>

            <aside className="ptit-sticky-rail">
              <Box className="ptit-card" p="5">
                <Flex direction="column" gap="3">
                  <Text
                    size="2"
                    weight="bold"
                    style={{ color: 'var(--ptit-ink)' }}
                  >
                    Thông tin hồ sơ tin đăng
                  </Text>

                  <DataList.Root>
                    <DataList.Item>
                      <DataList.Label minWidth="120px">
                        Loại tin:
                      </DataList.Label>
                      <DataList.Value>{post.kind}</DataList.Value>
                    </DataList.Item>

                    <DataList.Item>
                      <DataList.Label minWidth="120px">
                        Danh mục:
                      </DataList.Label>
                      <DataList.Value>{post.category}</DataList.Value>
                    </DataList.Item>

                    <DataList.Item>
                      <DataList.Label minWidth="120px">
                        Địa điểm:
                      </DataList.Label>
                      <DataList.Value>{post.place}</DataList.Value>
                    </DataList.Item>

                    <DataList.Item>
                      <DataList.Label minWidth="120px">Ngày:</DataList.Label>
                      <DataList.Value>
                        <span className="ptit-mono">
                          {formatDate(post.date)}
                        </span>
                      </DataList.Value>
                    </DataList.Item>

                    <DataList.Item>
                      <DataList.Label minWidth="120px">
                        Người đăng:
                      </DataList.Label>
                      <DataList.Value>
                        <span className="ptit-mono">{post.authorEmail}</span>
                      </DataList.Value>
                    </DataList.Item>

                    <DataList.Item>
                      <DataList.Label minWidth="120px">
                        Cập nhật lúc:
                      </DataList.Label>
                      <DataList.Value>
                        <span className="ptit-mono">{updatedAt}</span>
                      </DataList.Value>
                    </DataList.Item>
                  </DataList.Root>
                </Flex>
              </Box>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
