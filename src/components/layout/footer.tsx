'use client';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="pt-8 pb-24 sm:pb-24 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/55 tracking-widest font-mono">
          © {new Date().getFullYear()} MANTHAN ILAKE
        </p>
        <p className="text-xs text-white/50">
          Built with <span className="text-electric">Next.js</span>,{' '}
          <span className="text-white/80">TypeScript</span> &amp;{' '}
          <span className="text-purple-acc">Tailwind CSS</span>
        </p>
        <button
          type="button"
          onClick={scrollTop}
          className="text-xs text-white/60 hover:text-white transition-colors tracking-widest font-mono flex items-center gap-2 rounded px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
          aria-label="Back to top"
        >
          ↑ BACK TO TOP
        </button>
      </div>
    </footer>
  );
}
