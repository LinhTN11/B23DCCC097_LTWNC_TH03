import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import '@radix-ui/themes/styles.css';
import './globals.css';
import { Providers } from './providers';
import { Header } from '@/components/Header';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'PTIT Found',
    template: '%s | PTIT Found',
  },
  description: 'Tìm đồ thất lạc trong trường PTIT',
  metadataBase: new URL('http://localhost:3000'),
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Providers>
          <div className="ptit-shell">
            <Header />
            <main className="ptit-main">{children}</main>
            <footer className="ptit-footer">
              <div className="ptit-container ptit-footer-inner">
                <span>
                  PTIT Found — Cổng tra cứu và tiếp nhận tin đồ thất lạc PTIT
                </span>
                <span>Tòa A2 · Tòa B1 · Tòa C3 · Thư viện</span>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
