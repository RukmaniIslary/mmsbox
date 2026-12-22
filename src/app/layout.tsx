import type { Metadata } from 'next';
import './globals.css';
import AgeGate from '@/components/layout/AgeGate';

export const metadata: Metadata = {
  title: {
    default: 'MMSBox – Trending Adult Media Directory',
    template: '%s | MMSBox',
  },
  description:
    'MMSBox – the premier 18+ adult media directory. Browse trending and latest viral content. Adults only.',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'MMSBox',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        {/* Google Tag Manager */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NPR9Z46W"
        />
        {/* Google Analytics 4 */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-WJCMM233DD"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-WJCMM233DD');`,
          }}
        />
      </head>
      <body style={{ background: '#f7f7f7', color: '#111', minHeight: '100vh' }}>
        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NPR9Z46W"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <AgeGate>{children}</AgeGate>
      </body>
    </html>
  );
}
