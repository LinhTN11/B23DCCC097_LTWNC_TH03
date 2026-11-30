'use client';

import type { ReactNode } from 'react';
import { Theme } from '@radix-ui/themes';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Theme
      accentColor="ruby"
      grayColor="slate"
      radius="small"
      scaling="100%"
      appearance="light"
    >
      {children}
    </Theme>
  );
}
