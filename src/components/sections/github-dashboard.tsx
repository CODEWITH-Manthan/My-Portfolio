'use client';
import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { AlertCircle, ExternalLink, RefreshCw } from 'lucide-react';

interface LeetCodeData {
  total: number;
  easy: number;
  medium: number;
  hard: number;
  totals: {
    all: number | null;
    easy: number | null;
    medium: number | null;
    hard: number | null;
  };
}

type LeetCodeState =
  | { status: 'loading' }
  | { status: 'ready'; data: LeetCodeData }
  | { status: 'unavailable'; message: string };

class CalendarErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 px-4 rounded-xl border border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-3 text-white/60 text-sm">
            <AlertCircle size={18} className="text-white/50 flex-shrink-0" />
            <span>GitHub contribution graph is currently unavailable.</span>
          </div>
          <a
            href="https://github.com/CODEWITH-Manthan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-electric hover:underline"
          >
            View GitHub Profile <ExternalLink size={12} />
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    done.current = false;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (target === 0 || prefersReduced) {
      setCount(target);
      done.current = true;
      return;
    }

    let rafId = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !done.current) {
          done.current = true;
          const start = performance.now();
          const duration = 1200;
          const animate = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.floor(eased * target));
            if (p < 1) {
              rafId = requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => {
      obs.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function ProgressRing({
  value,
  total,
  color,
  label,
}: {
  value: number;
  total: number | null;
  color: string;
  label: string;
}) {
  const ref = useRef<SVGCircleElement>(null);
  const [animated, setAnimated] = useState(false);
  const R = 36;
  const C = 2 * Math.PI * R;
  const pct = total && total > 0 ? Math.min(value / total, 1) : 0;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setAnimated(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setAnimated(true);
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
          <circle cx="48" cy="48" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
          <circle
            ref={ref}
            cx="48"
            cy="48"
            r={R}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={animated ? C * (1 - pct) : C}
            className="progress-ring-circle"
            style={{ filter: `drop-shadow(0 0 6px ${color}55)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-white/90 font-bold text-base">{value}</span>
        </div>
      </div>
      <p className="text-white/75 text-xs font-medium">{label}</p>
      <p className="text-white/45 text-xs font-mono">
        {total ? `${value} / ${total}` : `${value} solved`}
      </p>
    </div>
  );
}

export default function GitHubDashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [lc, setLc] = useState<LeetCodeState>({ status: 'loading' });

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const fetchLeetCode = useCallback(async (signal?: AbortSignal) => {
    setLc({ status: 'loading' });
    try {
      const res = await fetch('/api/leetcode', { signal });
      const data = await res.json();
      if (!res.ok || !data?.available) {
        setLc({
          status: 'unavailable',
          message: data?.error || 'LeetCode statistics are temporarily unavailable.',
        });
        return;
      }

      setLc({
        status: 'ready',
        data: {
          total: data.total,
          easy: data.easy,
          medium: data.medium,
          hard: data.hard,
          totals: {
            all: data.totals?.all ?? null,
            easy: data.totals?.easy ?? null,
            medium: data.totals?.medium ?? null,
            hard: data.totals?.hard ?? null,
          },
        },
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setLc({
        status: 'unavailable',
        message: 'Could not reach LeetCode statistics service.',
      });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchLeetCode(controller.signal);
    return () => controller.abort();
  }, [fetchLeetCode]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: '#050505' }}
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div
          style={{
            transition: 'opacity 0.7s ease, transform 0.7s ease',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
          }}
        >
          <div className="section-label">Developer Activity</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white/90 mb-10 md:mb-12">
            Code <span className="gradient-text-blue">at a glance</span>
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {/* GitHub Contributions */}
          <div
            className="bento-card w-full overflow-hidden"
            style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.7s 0.1s ease' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <p className="section-label" style={{ marginBottom: 0 }}>
                GitHub Contributions
              </p>
              <a
                href="https://github.com/CODEWITH-Manthan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-white/60 hover:text-electric transition-colors"
              >
                @CODEWITH-Manthan <ExternalLink size={12} />
              </a>
            </div>
            <CalendarErrorBoundary>
              <div className="flex w-full overflow-x-auto pb-4 custom-scrollbar">
                <div className="min-w-max mx-auto px-2">
                  <GitHubCalendar
                    username="CODEWITH-Manthan"
                    colorScheme="dark"
                    blockSize={11}
                    blockMargin={3}
                    blockRadius={2}
                    fontSize={12}
                    showWeekdayLabels={true}
                    theme={{
                      dark: ['#161B22', '#0E4429', '#006D32', '#26A641', '#39D353'],
                    }}
                  />
                </div>
              </div>
            </CalendarErrorBoundary>
          </div>

          {/* LeetCode */}
          <div
            className="bento-card"
            style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.7s 0.2s ease' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <p className="section-label" style={{ marginBottom: 0 }}>
                LeetCode Problem Solving
              </p>
              <a
                href="https://leetcode.com/u/Manthan_Ilake/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-white/60 hover:text-electric transition-colors"
              >
                Manthan_Ilake <ExternalLink size={12} />
              </a>
            </div>

            {lc.status === 'loading' && (
              <div className="flex flex-col items-center justify-center py-10 gap-3" role="status" aria-live="polite">
                <div className="w-5 h-5 border-2 border-electric/30 border-t-electric rounded-full animate-spin" />
                <p className="text-white/50 text-xs font-mono">Fetching live LeetCode stats...</p>
              </div>
            )}

            {lc.status === 'unavailable' && (
              <div
                className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 px-4 rounded-xl border border-white/10 bg-white/[0.02]"
                role="status"
              >
                <div className="flex items-center gap-3 text-white/70 text-sm">
                  <AlertCircle size={18} className="text-amber-400/80 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white/85">LeetCode stats unavailable</p>
                    <p className="text-xs text-white/50 mt-0.5">{lc.message}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fetchLeetCode()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 text-xs font-mono text-white/80 hover:border-electric/50 hover:text-electric transition-colors"
                  >
                    <RefreshCw size={12} /> Retry
                  </button>
                  <a
                    href="https://leetcode.com/u/Manthan_Ilake/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-electric/30 bg-electric/10 text-xs font-mono text-electric hover:bg-electric/20 transition-colors"
                  >
                    Profile <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            )}

            {lc.status === 'ready' && (
              <div className="flex flex-col md:flex-row items-center justify-around py-4 gap-6 md:gap-0">
                <div className="text-center md:w-36">
                  <p className="text-3xl font-bold text-electric">
                    <AnimatedCounter target={lc.data.total} />
                  </p>
                  <p className="text-white/55 text-xs mt-1 font-mono">
                    {lc.data.totals.all ? `of ${lc.data.totals.all} Solved` : 'Total Solved'}
                  </p>
                </div>
                <div className="hidden md:block w-px h-12 bg-white/10" aria-hidden="true" />
                <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                  <ProgressRing value={lc.data.easy} total={lc.data.totals.easy} color="#22C55E" label="Easy" />
                  <ProgressRing value={lc.data.medium} total={lc.data.totals.medium} color="#F97316" label="Medium" />
                  <ProgressRing value={lc.data.hard} total={lc.data.totals.hard} color="#EF4444" label="Hard" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
