'use client';
import React, { useRef, useEffect, useState } from 'react';
import { GraduationCap, Briefcase, Mic, Award } from 'lucide-react';

type TimelineItem = {
  period: string;
  duration?: string;
  title: string;
  organization: string;
  category: 'Experience' | 'Speaking' | 'Education';
  highlights: string[];
  icon: React.ReactNode;
  accent: string;
};

const TIMELINE: TimelineItem[] = [
  {
    period: 'November 2026',
    title: 'Technical Speaker',
    organization: 'FLUX ECS Workshop',
    category: 'Speaking',
    highlights: [
      'Delivered a Data Structures and Algorithms (DSA) session to 30+ students.',
    ],
    icon: <Mic size={16} />,
    accent: '#22C55E',
  },
  {
    period: 'May – July 2026',
    duration: '8-week internship',
    title: 'Website Development Intern',
    organization: 'Piramal Art Foundation',
    category: 'Experience',
    highlights: [
      'Completed an eight-week website development internship.',
      'Worked on enhancing the PuppetZ website.',
    ],
    icon: <Briefcase size={16} />,
    accent: '#4F8CFF',
  },
  {
    period: 'September – November 2025',
    title: 'Web Development Intern',
    organization: 'EdiGlobe',
    category: 'Experience',
    highlights: [
      'Developed and optimized three responsive React.js and JavaScript pages.',
      'Reported a 15% improvement in user engagement.',
    ],
    icon: <Briefcase size={16} />,
    accent: '#8B5CF6',
  },
  {
    period: '2024 — 2028 (3rd Year)',
    title: 'B.E. Electronics & Computer Science Engineering',
    organization: 'VESIT, Mumbai',
    category: 'Education',
    highlights: [
      'Pursuing Bachelor of Engineering at Vivekanand Education Society Institute of Technology.',
      'Focused on software engineering, data structures & algorithms, databases, and full-stack web development.',
    ],
    icon: <GraduationCap size={16} />,
    accent: '#06B6D4',
  },
  {
    period: '2024',
    title: 'HSC — 12th Grade',
    organization: 'Maharashtra State Board',
    category: 'Education',
    highlights: [
      'Completed Higher Secondary Certificate examination in Physics, Chemistry, Mathematics, and Computer Science.',
    ],
    icon: <Award size={16} />,
    accent: '#F97316',
  },
];

function TimelineCard({
  item,
  delay,
  side,
}: {
  item: TimelineItem;
  delay: number;
  side: 'left' | 'right';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative pl-10 md:pl-0 md:w-1/2 ${
        side === 'left' ? 'md:pr-10' : 'md:pl-10 md:ml-auto'
      }`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.65s ${delay}ms cubic-bezier(0.16,1,0.3,1), transform 0.65s ${delay}ms cubic-bezier(0.16,1,0.3,1)`,
      }}
    >
      {/* Timeline dot */}
      <div
        className={`absolute top-6 w-3 h-3 rounded-full border-2 z-10 left-[18px] md:left-auto ${
          side === 'left' ? 'md:-right-[6px]' : 'md:-left-[6px]'
        }`}
        style={{
          borderColor: item.accent,
          background: '#050505',
          boxShadow: `0 0 10px ${item.accent}50`,
        }}
        aria-hidden="true"
      />

      <article className="bento-card">
        <div
          className="absolute top-0 left-0 w-0.5 h-full rounded-full"
          style={{ background: `linear-gradient(180deg, ${item.accent}, transparent)`, opacity: 0.6 }}
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div className="flex items-start gap-3">
            <div
              className="p-2 rounded-lg flex-shrink-0"
              style={{
                background: `${item.accent}18`,
                color: item.accent,
                border: `1px solid ${item.accent}35`,
              }}
              aria-hidden="true"
            >
              {item.icon}
            </div>
            <div>
              <p className="text-white/55 text-xs font-mono tracking-wider mb-0.5">
                {item.period}
                {item.duration ? ` · ${item.duration}` : ''}
              </p>
              <h3 className="text-white/95 font-semibold text-base leading-snug">{item.title}</h3>
              <p style={{ color: item.accent }} className="text-xs mt-0.5 font-medium">
                {item.organization}
              </p>
            </div>
          </div>

          <span
            className="px-2 py-0.5 rounded-full text-[11px] font-mono border"
            style={{
              borderColor: `${item.accent}30`,
              color: item.accent,
              background: `${item.accent}10`,
            }}
          >
            {item.category}
          </span>
        </div>

        <ul className="space-y-1.5 mt-3">
          {item.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2 text-white/65 text-sm leading-relaxed">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                style={{ background: item.accent }}
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

export default function TimelineSection() {
  return (
    <section
      id="timeline"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: '#050505' }}
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="section-label">Experience &amp; Education</div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white/95 mb-10 md:mb-14">
          Experience &amp; <span className="gradient-text-blue">timeline</span>
        </h2>

        <div className="relative">
          {/* Vertical connector line */}
          <div className="timeline-line" aria-hidden="true" />

          <div className="space-y-8">
            {TIMELINE.map((item, i) => (
              <div key={`${item.organization}-${item.title}`} className="relative md:flex md:items-start">
                <TimelineCard
                  item={item}
                  delay={i * 80}
                  side={i % 2 === 0 ? 'left' : 'right'}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
