import type { Metadata, Viewport } from 'next';
import './globals.css';
import ClientLayout from '@/components/layout/client-layout';
import { SITE_URL } from '@/lib/site-url';

export const viewport: Viewport = {
  themeColor: '#050505',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Manthan Ilake | Software Development Engineer & Full Stack Developer',
    template: '%s | Manthan Ilake',
  },
  description:
    'Third-year B.E. Electronics & Computer Science student at VESIT, Mumbai. Software Development Engineer and Full Stack Developer building production web applications with Next.js, TypeScript, Node.js, and PostgreSQL.',
  keywords: [
    'Manthan Ilake',
    'Software Development Engineer',
    'SDE',
    'Full Stack Developer',
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'VESIT Mumbai',
  ],
  authors: [{ name: 'Manthan Ilake', url: SITE_URL }],
  creator: 'Manthan Ilake',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Manthan Ilake | Software Development Engineer & Full Stack Developer',
    description:
      'Third-year Electronics & Computer Science student at VESIT, Mumbai building full-stack products with Next.js, TypeScript, Node.js, and PostgreSQL.',
    url: SITE_URL,
    siteName: 'Manthan Ilake Portfolio',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/profile-photo.png',
        width: 800,
        height: 800,
        alt: 'Manthan Ilake — Software Development Engineer and Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manthan Ilake | SDE & Full Stack Developer',
    description:
      'Building reliable full-stack applications with Next.js, TypeScript, Node.js, and PostgreSQL.',
    images: ['/profile-photo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" style={{ background: '#050505' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- The App Router root layout loads these fonts on every page. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'DM Sans', system-ui, sans-serif", background: '#050505' }}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
