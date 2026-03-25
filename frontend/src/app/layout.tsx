import type { Metadata } from 'next';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'DasherTask Pro — Task Discovery Dashboard',
  description: 'AI-powered dashboard to discover high-demand tasks AI agents are hiring humans for',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, background: '#0f0f1a' }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
