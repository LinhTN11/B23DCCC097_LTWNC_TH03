import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ListBullets,
  ShieldWarning,
} from '@phosphor-icons/react/dist/ssr';
import { Box, Flex, Heading, Text } from '@radix-ui/themes';

export const metadata: Metadata = {
  title: 'Không có quyền truy cập',
  robots: { index: false },
};

export default function ForbiddenPage() {
  return (
    <section className="ptit-band-tinted-grow">
      <div className="ptit-container">
        <Box className="ptit-card" p="6" style={{ maxWidth: '600px' }}>
          <Flex direction="column" gap="4" align="start">
            <Flex
              align="center"
              justify="center"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '6px',
                backgroundColor: 'var(--ptit-surface-subtle)',
                border: '1px solid var(--ptit-border)',
                color: 'var(--ptit-accent)',
              }}
              aria-hidden="true"
            >
              <ShieldWarning size={24} weight="regular" />
            </Flex>

            <Flex direction="column" gap="2">
              <Text className="ptit-kicker">HTTP 403 · Quyền truy cập</Text>
              <Heading
                as="h1"
                className="ptit-page-title"
                style={{ margin: 0 }}
              >
                Bạn không có quyền truy cập trang này
              </Heading>
              <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
                Tài khoản hiện tại không có quyền quản trị để mở khu vực kiểm
                duyệt. Vui lòng quay lại trang công khai hoặc đăng nhập bằng tài
                khoản phù hợp.
              </Text>
            </Flex>

            <Flex gap="3" wrap="wrap" pt="2">
              <Link href="/" className="ptit-btn-primary">
                <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                <span>Về trang chủ</span>
              </Link>
              <Link href="/posts" className="ptit-btn-secondary">
                <ListBullets size={16} weight="regular" aria-hidden="true" />
                <span>Xem tin đăng</span>
              </Link>
            </Flex>
          </Flex>
        </Box>
      </div>
    </section>
  );
}
