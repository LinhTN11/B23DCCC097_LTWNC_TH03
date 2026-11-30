import Link from 'next/link';
import { ArrowLeft, WarningCircle } from '@phosphor-icons/react/dist/ssr';
import { Box, Flex, Heading, Text } from '@radix-ui/themes';

export default function PostNotFound() {
  return (
    <section className="ptit-band-tinted-grow">
      <div className="ptit-container">
        <Box className="ptit-card" p="6" style={{ maxWidth: '580px' }}>
          <Flex direction="column" gap="3" align="start">
            <Flex align="center" gap="2">
              <WarningCircle
                size={22}
                weight="regular"
                color="var(--ptit-accent)"
                aria-hidden="true"
              />
              <Heading
                as="h1"
                className="ptit-section-title"
                style={{ margin: 0 }}
              >
                Không tìm thấy tin đăng
              </Heading>
            </Flex>

            <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
              Tin đăng bạn đang tìm không tồn tại, chưa được kiểm duyệt hoặc đã
              được đánh dấu hoàn tất.
            </Text>

            <Link href="/posts" className="ptit-btn-secondary">
              <ArrowLeft size={16} weight="regular" aria-hidden="true" />
              <span>Quay lại danh sách tin</span>
            </Link>
          </Flex>
        </Box>
      </div>
    </section>
  );
}
