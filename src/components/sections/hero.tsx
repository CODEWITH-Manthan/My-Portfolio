'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { Briefcase, Download, ArrowDown, Mail } from 'lucide-react';
import MagneticButton from '@/components/ui/magnetic-button';

const ROLES = [
  'Software Development Engineer',
  'Full Stack Developer',
  'Next.js & TypeScript Developer',
  'Backend & API Engineer',
];

const PARTICLE_COLORS = ['#8B5CF6', '#e879f9', '#14b8a6', '#4F8CFF'];

// Deterministic particle layout to guarantee identical SSR and client hydration
const PARTICLES = Array.from({ length: 24 }, (_, i) => {
  const seedA = ((i * 37 + 13) % 97) / 97;
  const seedB = ((i * 53 + 29) % 89) / 89;
  const seedC = ((i * 71 + 7) % 83) / 83;
  return {
    id: i,
    left: `${(seedA * 96 + 2).toFixed(2)}%`,
    top: `${(30 + seedB * 66).toFixed(2)}%`,
    delay: `${(seedC * 8).toFixed(2)}s`,
    duration: `${(7 + seedA * 9).toFixed(2)}s`,
    size: `${(1.2 + seedB * 2).toFixed(2)}px`,
    opacity: Number((0.2 + seedC * 0.45).toFixed(2)),
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
  };
});

function TypingText() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState(ROLES[0]);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (!mq.matches) {
      setDisplayed('');
    }
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(ROLES[0]);
      return;
    }

    const role = ROLES[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < role.length) {
      timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === role.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx, reducedMotion]);

  return (
    <span className="text-electric font-mono">
      {displayed}
      {!reducedMotion && <span className="typing-cursor" aria-hidden="true" />}
    </span>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    sectionRef.current.style.setProperty('--spotlight-x', `${x}%`);
    sectionRef.current.style.setProperty('--spotlight-y', `${y}%`);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => el.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#050505' }}
    >
      {/* Background layers */}
      <div className="animated-grid" aria-hidden="true" />
      <div className="aurora" aria-hidden="true" />
      <div className="aurora-orb3" aria-hidden="true" />
      <div className="aurora-orb4" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />

      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(79,140,255,0.3), rgba(139,92,246,0.3), transparent)',
        }}
        aria-hidden="true"
      />

      {/* Deterministic Particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="particle"
          aria-hidden="true"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
            background: p.color,
          }}
        />
      ))}

      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20 pb-24 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Mobile compact profile card */}
          <div className="flex lg:hidden justify-center hero-entrance" style={{ animationDelay: '0ms' }}>
            <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-white/[0.03] w-full max-w-md">
              <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border border-white/10">
                <Image
                  src="/profile-photo.png"
                  alt="Manthan Ilake — Software Development Engineer and Full Stack Developer"
                  fill
                  priority
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-white text-base font-display font-bold tracking-tight mb-0.5">
                  Manthan Ilake
                </p>
                <p className="text-white/60 text-xs mb-2">3rd-Year ECS · Full Stack &amp; SDE</p>
                <div className="flex flex-wrap gap-1">
                  {['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL'].map((s) => (
                    <span
                      key={s}
                      className="skill-chip font-mono"
                      style={{ fontSize: '0.625rem', padding: '0.15rem 0.5rem' }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Left — Content */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs text-white/75 tracking-wider mb-6 md:mb-7 hero-entrance font-mono"
              style={{ animationDelay: '0ms' }}
            >
              <span className="online-dot" aria-hidden="true" />
              OPEN TO SDE &amp; FULL STACK ROLES
            </div>

            <p
              className="text-white/55 text-xs tracking-[0.2em] uppercase mb-2 md:mb-3 hero-entrance font-mono"
              style={{ animationDelay: '80ms' }}
            >
              Hello, I&apos;m
            </p>

            <h1
              className="hero-entrance font-display"
              style={{
                fontWeight: 800,
                fontSize: 'clamp(2.5rem, 7.5vw, 5.25rem)',
                lineHeight: 0.94,
                letterSpacing: '-0.05em',
                marginBottom: '1rem',
                animationDelay: '140ms',
              }}
            >
              <span className="gradient-text">Manthan</span>
              <br />
              <span className="text-white/95">Ilake</span>
            </h1>

            <p
              className="text-white/60 text-xs md:text-sm tracking-wide mb-3 hero-entrance font-mono"
              style={{ animationDelay: '220ms' }}
            >
              Third-Year B.E. Electronics &amp; Computer Science · VESIT, Mumbai
            </p>

            <div
              className="text-lg md:text-xl font-medium text-white/85 mb-5 min-h-[2rem] hero-entrance"
              style={{ animationDelay: '280ms' }}
            >
              <TypingText />
            </div>

            <p
              className="text-white/60 text-sm md:text-base leading-relaxed max-w-lg mb-8 md:mb-10 hero-entrance"
              style={{ animationDelay: '340ms' }}
            >
              Engineering reliable full-stack applications with clean TypeScript architecture, REST APIs, relational and NoSQL databases, and strong Data Structures &amp; Algorithms fundamentals.
            </p>

            <div
              className="flex flex-wrap gap-3 hero-entrance"
              style={{ animationDelay: '400ms' }}
            >
              <MagneticButton>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(79,140,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                  style={{
                    background: 'linear-gradient(135deg, #4F8CFF, #8B5CF6)',
                    boxShadow: '0 0 0 1px rgba(79,140,255,0.35)',
                  }}
                >
                  <Briefcase size={14} aria-hidden="true" />
                  View Projects
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="https://image2url.com/r2/default/images/1771150370252-5450d2ff-ca50-4e3d-8cd5-d0120a68684b.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-white/85 font-medium text-sm transition-all hover:border-white/30 hover:text-white hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <Download size={14} aria-hidden="true" />
                  Resume
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 text-white/85 font-medium text-sm transition-all hover:border-white/30 hover:text-white hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <Mail size={14} aria-hidden="true" />
                  Contact Me
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Right — Desktop Developer Card */}
          <div className="hidden lg:flex justify-center hero-entrance" style={{ animationDelay: '260ms' }}>
            <div className="dev-card animate-float w-80">
              <div className="dev-card-inner">
                <div className="relative w-56 h-56 mx-auto mb-5 rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src="/profile-photo.png"
                    alt="Manthan Ilake — Software Development Engineer and Full Stack Developer"
                    fill
                    priority
                    sizes="224px"
                    className="object-cover"
                  />
                </div>

                <div className="text-center">
                  <p className="text-white text-lg font-display font-bold tracking-tight mb-0.5">
                    Manthan Ilake
                  </p>
                  <p className="text-white/60 text-sm">SDE &amp; Full Stack Developer</p>
                  <p className="text-white/45 text-xs mt-0.5 font-mono">VESIT Mumbai · Class of 2028</p>

                  <div className="flex flex-wrap gap-1.5 justify-center mt-4">
                    {['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL'].map((s) => (
                      <span
                        key={s}
                        className="skill-chip font-mono"
                        style={{ fontSize: '0.68rem' }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hidden sm:flex absolute bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 hero-entrance"
        style={{ animationDelay: '550ms' }}
        aria-hidden="true"
      >
        <div className="scroll-indicator flex flex-col items-center gap-1">
          <ArrowDown size={14} className="text-white/35" strokeWidth={1.5} />
          <div className="w-px h-8 bg-gradient-to-b from-white/25 to-transparent" />
          <span className="text-white/35 text-[10px] tracking-widest font-mono">SCROLL</span>
        </div>
      </div>
    </section>
  );
}
