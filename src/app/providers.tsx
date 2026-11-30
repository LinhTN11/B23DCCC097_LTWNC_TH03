'use client';

import type { ReactNode } from 'react';
import { SessionProvider } from 'next-auth/react';
import { Theme } from '@radix-ui/themes';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <Theme
        accentColor="ruby"
        grayColor="slate"
        radius="small"
        scaling="100%"
        appearance="light"
      >
        {children}
      </Theme>
    </SessionProvider>
  );
}
