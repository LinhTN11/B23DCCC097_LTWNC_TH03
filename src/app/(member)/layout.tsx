import type { ReactNode } from 'react';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import { Flex, Text } from '@radix-ui/themes';

export default function MemberLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div style={{ flex: '1 0 auto', display: 'flex', flexDirection: 'column' }}>
      <div className="ptit-member-banner">
        <div className="ptit-container">
          <Flex align="center" gap="2">
            <ShieldCheck
              size={18}
              weight="regular"
              color="var(--ptit-accent)"
              aria-hidden="true"
            />
            <Text size="2" weight="medium" style={{ color: 'var(--ptit-ink)' }}>
              Khu vực thành viên
            </Text>
          </Flex>
        </div>
      </div>
      {children}
    </div>
  );
}
