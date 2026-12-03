'use client';
import dynamic from 'next/dynamic';
import { Toaster } from '@/components/ui/toaster';
import FloatingDock from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ScrollProgress from '@/components/ui/scroll-progress';
import BackToTop from '@/components/ui/back-to-top';

const CustomCursor = dynamic(() => import('@/components/ui/custom-cursor'), { ssr: false });
const SplashCursor = dynamic(() => import('@/components/ui/splash-cursor'), { ssr: false });
const CommandPalette = dynamic(() => import('@/components/ui/command-palette'), { ssr: false });

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-electric focus:text-white focus:text-sm focus:font-medium focus:outline-none"
      >
        Skip to main content
      </a>

      <div className="noise-overlay" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor />
      <SplashCursor COLOR="#161bbf" RAINBOW_MODE={false} />
      <div className="scanline-effect" aria-hidden="true" />
      <FloatingDock />
      <main id="main-content">{children}</main>
      <Footer />
      <CommandPalette />
      <Toaster />
      <BackToTop />
    </div>
  );
}
