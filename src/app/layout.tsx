import type { Metadata } from 'next';
import './globals.css';
import GrainOverlay from '@/components/GrainOverlay';

export const metadata: Metadata = {
  metadataBase: new URL('https://nexasapiens.com'),
  title: 'Nexa Sapiens — 3-Developer Custom Software Studio in India',
  description:
    'Nexa Sapiens is A developer custom software studio in India. We design and build internal operations platforms, HRMS, and data pipelines for mid-sized BPOs, manufacturers, and distributors.',
  icons: {
    icon: '/logos/tota.svg',
  },
  openGraph: {
    title: 'Nexa Sapiens | 3-Developer Custom Software Studio',
    description:
      'Custom software that replaces operational chaos. Plain writing, predictable delivery, and direct access to 3 developers.',
    type: 'website',
    url: 'https://nexasapiens.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="selection:bg-ink selection:text-lavender">
        <GrainOverlay />
        {children}
      </body>
    </html>
  );
}

