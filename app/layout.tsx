import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
const socialImageUrl = new URL('og.png', `${siteUrl.replace(/\/$/, '')}/`).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Creative Growth Studio — One brief. Every way to make it perform.',
  description:
    'A concept for a creative growth platform connecting strategy, AI, actors, creators, influencers, production, distribution, and performance learning.',
  openGraph: {
    title: 'Creative Growth Studio',
    description: 'One brief. Every way to make it perform.',
    type: 'website',
    images: [{ url: socialImageUrl, width: 1200, height: 630, alt: 'Creative Growth Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Creative Growth Studio',
    description: 'One brief. Every way to make it perform.',
    images: [socialImageUrl],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
