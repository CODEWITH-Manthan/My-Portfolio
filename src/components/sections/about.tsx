'use client';
import React, { useRef, useEffect, useState } from 'react';
import { GraduationCap, Target, Layers, Zap, Code2, Terminal } from 'lucide-react';

type BentoCard = {
  title: string;
  content: React.ReactNode;
  className?: string;
  icon: React.ReactNode;
  accent?: string;
};

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function BentoItem({ card, delay }: { card: BentoCard; delay: number }) {
  const { ref, visible } = useInView(0.1);
  return (
    <div
      ref={ref}
      className={`bento-card ${card.className ?? ''}`}
      style={{
        transition: `opacity 0.6s ${delay}ms cubic-bezier(0.16,1,0.3,1), transform 0.6s ${delay}ms cubic-bezier(0.16,1,0.3,1)`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div style={{ color: card.accent ?? '#4F8CFF' }} aria-hidden="true">
          {card.icon}
        </div>
        <h3 className="text-white/65 text-xs font-mono tracking-widest uppercase">{card.title}</h3>
      </div>
      <div>{card.content}</div>
    </div>
  );
}

const cards: BentoCard[] = [
  {
    title: 'Engineering Profile',
    icon: <Terminal size={16} />,
    accent: '#4F8CFF',
    content: (
      <div>
        <p className="text-white/75 text-sm leading-relaxed">
          I am a third-year <span className="text-electric font-medium">Electronics &amp; Computer Science Engineering</span> student at VESIT, Mumbai, focused on{' '}
          <span className="text-white font-medium">Software Development Engineering</span> and{' '}
          <span className="text-white font-medium">Full Stack Web Development</span>. I enjoy designing end-to-end systems—from responsive React and Next.js interfaces to validated Node.js APIs, database schemas, and production deployments.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {['Full-Stack Architecture', 'REST APIs & Databases', 'DSA & Problem Solving'].map((t) => (
            <span
              key={t}
              className="skill-chip"
              style={{ fontSize: '0.72rem', padding: '0.2rem 0.65rem' }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    className: 'md:col-span-2',
  },
  {
    title: 'Education',
    icon: <GraduationCap size={16} />,
    accent: '#8B5CF6',
    content: (
      <div>
        <p className="font-semibold text-white/90 text-sm">VESIT, Mumbai</p>
        <p className="text-white/55 text-xs mt-0.5 leading-relaxed">
          Vivekanand Education Society Institute of Technology
        </p>
        <p className="text-purple-acc text-xs mt-1.5 font-medium">
          B.E. Electronics &amp; Computer Science (3rd Year)
        </p>
        <div className="flex items-center gap-2 mt-2.5 font-mono">
          <span className="text-white/55 text-xs px-2 py-0.5 border border-white/10 rounded">2024</span>
          <span className="text-white/40 text-xs">→</span>
          <span className="text-white/55 text-xs px-2 py-0.5 border border-white/10 rounded">2028</span>
        </div>
      </div>
    ),
  },
  {
    title: 'Target Roles',
    icon: <Target size={16} />,
    accent: '#22C55E',
    content: (
      <p className="text-white/70 text-sm leading-relaxed">
        Seeking <span className="text-success font-medium">Software Development Engineer (SDE)</span> and{' '}
        <span className="text-white font-medium">Full Stack Developer</span> internships and fresher roles where I can contribute to production codebases, backend services, and scalable user-facing features.
      </p>
    ),
  },
  {
    title: 'Core Stack',
    icon: <Layers size={16} />,
    accent: '#F97316',
    content: (
      <div className="flex flex-wrap gap-1.5">
        {['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'MongoDB', 'Firebase', 'Tailwind CSS'].map(
          (t) => (
            <span key={t} className="skill-chip">
              {t}
            </span>
          )
        )}
      </div>
    ),
  },
  {
    title: 'Current Focus',
    icon: <Zap size={16} />,
    accent: '#4F8CFF',
    content: (
      <ul className="space-y-2">
        {[
          'Data Structures & Algorithms in C++ / Python',
          'Backend API design, validation & error handling',
          'Relational schema modeling with Prisma & PostgreSQL',
          'Accessible, performant Next.js applications',
        ].map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-electric mt-1.5" aria-hidden="true" />
            <span className="text-xs text-white/70 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: 'Speaking & Practice',
    icon: <Code2 size={16} />,
    accent: '#8B5CF6',
    content: (
      <p className="text-white/70 text-sm leading-relaxed">
        Delivered a Data Structures &amp; Algorithms workshop at <span className="text-white/90 font-medium">FLUX ECS</span> to 30+ students, and consistently sharpen problem-solving skills on LeetCode and GitHub.
      </p>
    ),
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: '#050505' }}
    >
      <div className="animated-grid" aria-hidden="true" style={{ opacity: 0.4 }} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-10">
          <div className="section-label">About me</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white/95">
            The engineer <span className="gradient-text-blue">behind the code</span>
          </h2>
        </div>

        {/* Grounded factual highlights */}
        <div className="grid grid-cols-3 gap-4 mb-10 w-full max-w-md">
          {[
            { value: '3rd Yr', label: 'B.E. ECS' },
            { value: '2', label: 'Internships' },
            { value: '30+', label: 'DSA Mentored' },
          ].map((s) => (
            <div key={s.label} className="p-3 rounded-xl border border-white/10 bg-white/[0.02] text-center">
              <p className="text-xl md:text-2xl font-bold text-electric">{s.value}</p>
              <p className="text-white/55 text-[11px] font-mono tracking-wider mt-0.5 uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {cards.map((card, i) => (
            <BentoItem key={card.title} card={card} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}
