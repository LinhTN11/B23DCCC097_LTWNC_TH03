import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import { Badge, Box, Flex, Heading, Text } from '@radix-ui/themes';
import { auth } from '@/auth';
import { LoginForm } from './LoginForm';

export const metadata: Metadata = {
  title: 'Đăng nhập',
  robots: { index: false },
};

function getSafeCallbackUrl(raw: string | string[] | undefined): string {
  if (typeof raw === 'string' && raw.startsWith('/') && !raw.startsWith('//')) {
    return raw;
  }
  return '/my-posts';
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect('/');
  }

  const params = await searchParams;
  const safeCallbackUrl = getSafeCallbackUrl(params.callbackUrl);

  return (
    <section className="ptit-band-tinted-grow">
      <div className="ptit-container">
        <div className="ptit-auth-split">
          <Flex direction="column" gap="5" pt="2">
            <Flex direction="column" gap="3" align="start">
              <Text as="p" className="ptit-kicker" style={{ margin: 0 }}>
                Xác thực thành viên · PTIT Found
              </Text>
              <Heading
                as="h2"
                className="ptit-page-title"
                style={{ margin: 0 }}
              >
                Đăng tin & quản lý tài sản thất lạc
              </Heading>
              <Text
                size="2"
                style={{ color: 'var(--ptit-ink-muted)', lineHeight: 1.65 }}
              >
                Thành viên sử dụng tài khoản PTIT để gửi thông báo đồ thất lạc
                hoặc nhặt được, theo dõi trạng thái kiểm duyệt và đánh dấu đã
                nhận lại tài sản.
              </Text>
            </Flex>

            <Box className="ptit-card" p="5">
              <Flex direction="column" gap="3">
                <Flex align="center" gap="2">
                  <ShieldCheck
                    size={18}
                    weight="regular"
                    color="var(--ptit-accent)"
                    aria-hidden="true"
                  />
                  <Text
                    size="2"
                    weight="bold"
                    style={{ color: 'var(--ptit-ink)' }}
                  >
                    Tài khoản thực hành
                  </Text>
                </Flex>

                <Flex direction="column" gap="2">
                  <Flex align="center" justify="between" gap="3" wrap="wrap">
                    <span
                      className="ptit-mono"
                      style={{ fontSize: '0.8125rem', color: 'var(--ptit-ink)' }}
                    >
                      sv01@ptit.edu.vn / sv123456
                    </span>
                    <Badge color="gray" variant="soft">
                      member
                    </Badge>
                  </Flex>
                  <Flex align="center" justify="between" gap="3" wrap="wrap">
                    <span
                      className="ptit-mono"
                      style={{ fontSize: '0.8125rem', color: 'var(--ptit-ink)' }}
                    >
                      sv02@ptit.edu.vn / sv123456
                    </span>
                    <Badge color="gray" variant="soft">
                      member
                    </Badge>
                  </Flex>
                  <Flex align="center" justify="between" gap="3" wrap="wrap">
                    <span
                      className="ptit-mono"
                      style={{ fontSize: '0.8125rem', color: 'var(--ptit-ink)' }}
                    >
                      admin@ptit.edu.vn / admin123
                    </span>
                    <Badge color="ruby" variant="soft">
                      admin
                    </Badge>
                  </Flex>
                </Flex>
              </Flex>
            </Box>
          </Flex>

          <Box className="ptit-card" p="6">
            <LoginForm callbackUrl={safeCallbackUrl} />
          </Box>
        </div>
      </div>
    </section>
  );
}
