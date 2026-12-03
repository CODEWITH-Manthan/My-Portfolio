'use client';
import { useRef, useEffect, useState } from 'react';

const SKILL_CATEGORIES = [
  {
    key: 'Programming Languages',
    accent: '#F97316',
    skills: ['JavaScript', 'TypeScript', 'C++', 'Python'],
  },
  {
    key: 'Frontend Development',
    accent: '#4F8CFF',
    skills: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    key: 'Backend Development',
    accent: '#8B5CF6',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Prisma', 'Firebase'],
  },
  {
    key: 'Databases',
    accent: '#22C55E',
    skills: ['PostgreSQL', 'Cloud Firestore'],
  },
  {
    key: 'AI and Generative AI',
    accent: '#EC4899',
    skills: ['Gemini API', 'Genkit prompts and flows'],
  },
  {
    key: 'Developer Tools and Platforms',
    accent: '#06B6D4',
    skills: ['Git', 'GitHub', 'Docker', 'Vercel'],
  },
] as const;

type FilterOption = 'All' | (typeof SKILL_CATEGORIES)[number]['key'];

export default function TechStackSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<FilterOption>('All');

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

  const displayedCategories =
    active === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.key === active);

  return (
    <section
      id="skills"
      ref={ref}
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
          <div className="section-label">Technical Skills</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white/95 mb-8 md:mb-10">
            Tools of the <span className="gradient-text-blue">trade</span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter skills by category">
          {(['All', ...SKILL_CATEGORIES.map((c) => c.key)] as FilterOption[]).map((cat) => {
            const catMeta = SKILL_CATEGORIES.find((c) => c.key === cat);
            const accent = catMeta?.accent ?? '#4F8CFF';
            const isSelected = active === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(cat)}
                className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                style={{
                  borderColor: isSelected ? accent : 'rgba(255,255,255,0.12)',
                  background: isSelected ? `${accent}20` : 'rgba(255,255,255,0.02)',
                  color: isSelected ? accent : 'rgba(255,255,255,0.68)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Categorized Skills Grid */}
        <div
          className={`grid gap-5 ${
            active === 'All' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 max-w-2xl'
          }`}
        >
          {displayedCategories.map((category, idx) => (
            <div
              key={category.key}
              className="bento-card"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.6s ${idx * 60}ms ease, transform 0.6s ${idx * 60}ms ease`,
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="text-sm font-semibold text-white/90">{category.key}</h3>
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: category.accent }}
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-chip"
                    style={{ borderColor: `${category.accent}28` }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: category.accent }}
                      aria-hidden="true"
                    />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
