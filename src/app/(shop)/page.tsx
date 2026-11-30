import Link from 'next/link';
import {
  ArrowRight,
  ClipboardText,
  Handshake,
  MapPin,
  ShieldCheck,
} from '@phosphor-icons/react/dist/ssr';
import { Badge, Box, Flex, Heading, Text } from '@radix-ui/themes';
import { PLACES } from '@/data/posts';
import { formatDate } from '@/lib/format';
import { getPublicPostsImmediate } from '@/lib/posts';

export default function HomePage() {
  const posts = getPublicPostsImmediate();
  const recentPosts = posts.slice(0, 4);
  const lostCount = posts.filter((p) => p.kind === 'Thất lạc').length;
  const foundCount = posts.filter((p) => p.kind === 'Nhặt được').length;
  const totalCount = posts.length || 1;
  const lostPercent = Math.round((lostCount / totalCount) * 100);
  const foundPercent = 100 - lostPercent;

  const zoneCounts = PLACES.map((place) => ({
    place,
    total: posts.filter((p) => p.place === place).length,
  }));

  return (
    <>
      {/* Band 1: Full-Bleed White Hero + Zone Ledger */}
      <section className="ptit-band-white" aria-labelledby="hero-heading">
        <div className="ptit-container">
          <div className="ptit-hero-grid">
            <Flex direction="column" gap="4" align="start">
              <Text as="p" className="ptit-kicker" style={{ margin: 0 }}>
                Cổng thông tin đồ thất lạc · Học viện PTIT
              </Text>

              <Heading
                as="h1"
                id="hero-heading"
                className="ptit-hero-title"
                style={{ margin: 0 }}
              >
                PTIT Found – Tìm đồ thất lạc
              </Heading>

              <Text
                as="p"
                size="3"
                style={{
                  color: 'var(--ptit-ink-muted)',
                  maxWidth: '58ch',
                  margin: 0,
                }}
              >
                Hệ thống tra cứu và tiếp nhận thông báo tài sản thất lạc, nhặt
                được trong khuôn viên Học viện Công nghệ Bưu chính Viễn thông.
              </Text>

              <Box
                className="ptit-card-subtle"
                p="4"
                style={{ width: '100%', maxWidth: '560px' }}
              >
                <Flex direction="column" gap="3">
                  <Flex align="center" justify="between" gap="4" wrap="wrap">
                    <Flex direction="column" gap="1">
                      <Text
                        size="5"
                        weight="bold"
                        className="ptit-tnum"
                        style={{ color: 'var(--ptit-ink)' }}
                      >
                        {posts.length} tin đang hiển thị
                      </Text>
                      <Text
                        size="2"
                        className="ptit-tnum"
                        style={{ color: 'var(--ptit-ink-muted)' }}
                      >
                        {lostCount} tin thất lạc · {foundCount} tin nhặt được
                      </Text>
                    </Flex>

                    <Link href="/posts" className="ptit-btn-primary">
                      <span>Xem tất cả tin</span>
                      <ArrowRight size={16} weight="bold" aria-hidden="true" />
                    </Link>
                  </Flex>

                  <div className="ptit-ratio-bar" aria-hidden="true">
                    <div
                      className="ptit-ratio-lost"
                      style={{ width: `${lostPercent}%` }}
                    />
                    <div
                      className="ptit-ratio-found"
                      style={{ width: `${foundPercent}%` }}
                    />
                  </div>
                </Flex>
              </Box>
            </Flex>

            <aside className="ptit-card" aria-label="Phân bố theo khu vực PTIT">
              <Box
                px="4"
                py="3"
                style={{
                  backgroundColor: 'var(--ptit-canvas)',
                  borderBottom: '1px solid var(--ptit-border)',
                  borderTopLeftRadius: '7px',
                  borderTopRightRadius: '7px',
                }}
              >
                <Flex align="center" justify="between">
                  <Text
                    size="2"
                    weight="bold"
                    style={{ color: 'var(--ptit-ink)' }}
                  >
                    Phân bố theo khu vực PTIT
                  </Text>
                  <Text
                    size="1"
                    weight="medium"
                    className="ptit-tnum"
                    style={{ color: 'var(--ptit-ink-muted)' }}
                  >
                    4 khu vực
                  </Text>
                </Flex>
              </Box>

              <div>
                {zoneCounts.map(({ place, total }) => (
                  <Link
                    key={place}
                    href={`/posts?place=${encodeURIComponent(place)}`}
                    className="ptit-zone-row"
                  >
                    <Flex align="center" gap="2">
                      <MapPin
                        size={16}
                        weight="regular"
                        color="var(--ptit-accent)"
                        aria-hidden="true"
                      />
                      <Text size="2" weight="medium">
                        {place}
                      </Text>
                    </Flex>

                    <Flex align="center" gap="2">
                      <Badge color="gray" variant="soft">
                        <span className="ptit-tnum">{total} tin</span>
                      </Badge>
                      <ArrowRight
                        size={14}
                        weight="regular"
                        color="var(--ptit-ink-muted)"
                        aria-hidden="true"
                      />
                    </Flex>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Band 2: Full-Bleed Tinted 4-Column Recent Verified Posts */}
      <section className="ptit-band-tinted" aria-labelledby="recent-heading">
        <div className="ptit-container">
          <Flex direction="column" gap="5">
            <Flex align="center" justify="between" gap="3" wrap="wrap">
              <Flex direction="column" gap="1">
                <Heading
                  as="h2"
                  id="recent-heading"
                  className="ptit-section-title"
                  style={{ margin: 0 }}
                >
                  Tin mới được kiểm duyệt
                </Heading>
                <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
                  Các thông báo đã được quản trị viên xác minh và hiển thị công
                  khai gần đây.
                </Text>
              </Flex>

              <Link href="/posts" className="ptit-btn-secondary">
                <span>Tra cứu đầy đủ</span>
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </Link>
            </Flex>

            <div className="ptit-recent-grid">
              {recentPosts.map((post) => (
                <article key={post.id} className="ptit-card">
                  <Box p="4">
                    <Flex direction="column" gap="2">
                      <Flex align="center" justify="between" gap="2">
                        <Badge
                          color={post.kind === 'Thất lạc' ? 'ruby' : 'teal'}
                          variant="soft"
                        >
                          {post.kind}
                        </Badge>
                        <Text
                          size="1"
                          className="ptit-mono"
                          style={{ color: 'var(--ptit-ink-muted)' }}
                        >
                          #{String(post.id).padStart(3, '0')} ·{' '}
                          {formatDate(post.date)}
                        </Text>
                      </Flex>

                      <Link
                        href={`/posts/${post.id}`}
                        className="ptit-table-link"
                        style={{ fontSize: '1rem' }}
                      >
                        {post.title}
                      </Link>

                      <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
                        {post.place} · {post.category}
                      </Text>
                    </Flex>
                  </Box>
                </article>
              ))}
            </div>
          </Flex>
        </div>
      </section>

      {/* Band 3: Full-Bleed White Asymmetric 4:8 Process & Governance */}
      <section className="ptit-band-white-end" aria-labelledby="process-heading">
        <div className="ptit-container">
          <div className="ptit-governance-grid">
            <Flex direction="column" gap="3" align="start">
              <Heading
                as="h2"
                id="process-heading"
                className="ptit-section-title"
                style={{ margin: 0 }}
              >
                Quy trình tiếp nhận & hoàn trả tại PTIT
              </Heading>
              <Text
                size="2"
                style={{ color: 'var(--ptit-ink-muted)', lineHeight: 1.65 }}
              >
                Mỗi tin đăng đều trải qua 3 bước minh bạch để bảo vệ thông tin
                sinh viên và rút ngắn thời gian trao trả tài sản trong học viện.
              </Text>
              <Link href="/my-posts" className="ptit-btn-secondary">
                <span>Đăng tin của bạn</span>
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </Link>
            </Flex>

            <div className="ptit-process-rail">
              <div className="ptit-process-step">
                <Flex align="center" justify="between">
                  <span className="ptit-step-index">01</span>
                  <ClipboardText
                    size={18}
                    weight="regular"
                    color="var(--ptit-ink-muted)"
                    aria-hidden="true"
                  />
                </Flex>
                <Text
                  size="3"
                  weight="bold"
                  style={{ color: 'var(--ptit-ink)' }}
                >
                  Đăng tin
                </Text>
                <Text
                  size="2"
                  style={{ color: 'var(--ptit-ink-muted)', lineHeight: 1.6 }}
                >
                  Thành viên cung cấp thông tin vật dụng thất lạc hoặc nhặt
                  được, kèm khu vực và phương thức liên hệ.
                </Text>
              </div>

              <div className="ptit-process-step">
                <Flex align="center" justify="between">
                  <span className="ptit-step-index">02</span>
                  <ShieldCheck
                    size={18}
                    weight="regular"
                    color="var(--ptit-ink-muted)"
                    aria-hidden="true"
                  />
                </Flex>
                <Text
                  size="3"
                  weight="bold"
                  style={{ color: 'var(--ptit-ink)' }}
                >
                  Kiểm duyệt
                </Text>
                <Text
                  size="2"
                  style={{ color: 'var(--ptit-ink-muted)', lineHeight: 1.6 }}
                >
                  Quản trị viên rà soát nội dung tin mới để bảo đảm chính xác
                  trước khi hiển thị công khai.
                </Text>
              </div>

              <div className="ptit-process-step">
                <Flex align="center" justify="between">
                  <span className="ptit-step-index">03</span>
                  <Handshake
                    size={18}
                    weight="regular"
                    color="var(--ptit-ink-muted)"
                    aria-hidden="true"
                  />
                </Flex>
                <Text
                  size="3"
                  weight="bold"
                  style={{ color: 'var(--ptit-ink)' }}
                >
                  Trả lại đồ
                </Text>
                <Text
                  size="2"
                  style={{ color: 'var(--ptit-ink-muted)', lineHeight: 1.6 }}
                >
                  Hai bên đối chiếu thông tin nhận dạng và người đăng đánh dấu
                  hoàn tất khi tài sản đã được trao trả.
                </Text>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
