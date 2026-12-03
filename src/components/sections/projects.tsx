'use client';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { Github, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  contribution: string;
  tech: string[];
  features: string[];
  github: string;
  live?: string;
  accent: string;
  thumbnail: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'alumni-connect',
    title: 'AlumniConnect',
    tagline: 'Alumni Mentorship Platform',
    description:
      'A full-stack web platform enabling college alumni and students to connect, share opportunities, manage events, and engage in mentorship.',
    problem:
      'Alumni and current students lacked a unified digital platform to stay connected, discover mentorship, and share career opportunities after graduation.',
    solution:
      'Built a real-time mentorship and networking web application with authentication, user profiles, an opportunity board, event scheduling, and admin moderation.',
    contribution:
      'I worked on AlumniConnect with a team. I fixed the password reset flow, updated how the admin panel displays student verification status, and improved the messaging page.',
    tech: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Vercel'],
    features: [
      'Real-time notifications',
      'User profile management',
      'Opportunity board',
      'Event calendar',
      'Admin dashboard',
    ],
    github: 'https://github.com/CODEWITH-Manthan/AlumniConnect',
    live: 'https://alumni-connect-uk2q.vercel.app/',
    accent: '#4F8CFF',
    thumbnail: '/Alumni-connect.png',
  },
  {
    id: 'certi-gen',
    title: 'Certi-Gen',
    tagline: 'Certificate Generator',
    description:
      'A web application for generating and downloading customized professional certificates in bulk directly from spreadsheet uploads.',
    problem:
      'Creating and distributing certificates manually for workshops and events is slow, error-prone, and often requires complex or paid design tools.',
    solution:
      'Built a fast spreadsheet-to-certificate pipeline where organizers upload recipient data, pick a template, and generate certificates in seconds.',
    contribution:
      'Developed the Next.js and TypeScript application, implemented spreadsheet upload and batch certificate generation workflows, configured Prisma with PostgreSQL, and deployed on Vercel.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    features: [
      'Instant certificate generation',
      'Spreadsheet upload support',
      'Zero-configuration workflow',
      'High-volume batch processing',
    ],
    github: 'https://github.com/CODEWITH-Manthan/Certi-Generator',
    live: 'https://certi-generator-five.vercel.app/',
    accent: '#FACC15',
    thumbnail: '/certgen.png',
  },
];

function ProjectCard({
  project,
  delay,
  expanded,
  onToggle,
}: {
  project: ProjectItem;
  delay: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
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

  const detailsId = `project-details-${project.id}`;

  return (
    <article
      ref={ref}
      className="project-card flex flex-col"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.65s ${delay}ms cubic-bezier(0.16,1,0.3,1), transform 0.65s ${delay}ms cubic-bezier(0.16,1,0.3,1), border-color 0.3s ease`,
        borderColor: expanded ? `${project.accent}50` : undefined,
      }}
    >
      <div
        className="h-px w-full"
        style={{
          background: `linear-gradient(90deg, ${project.accent}, ${project.accent}40, transparent)`,
        }}
        aria-hidden="true"
      />

      <div className="relative w-full aspect-video overflow-hidden bg-black/30">
        <Image
          src={project.thumbnail}
          alt={`${project.title} — ${project.tagline} interface preview`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain"
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, ${project.accent}60, transparent)` }}
          aria-hidden="true"
        />
      </div>

      <div className="p-6 md:p-7 flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-white/45 text-xs font-mono tracking-widest uppercase mb-1">
              {project.tagline}
            </p>
            <h3 className="text-2xl font-bold text-white/95">{project.title}</h3>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-white/10 rounded-lg text-white/65 hover:text-white hover:border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
              aria-label={`${project.title} GitHub repository`}
              title="GitHub Repository"
            >
              <Github size={16} />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-white/10 rounded-lg text-white/65 hover:text-white hover:border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                aria-label={`${project.title} live deployment`}
                title="Live Deployment"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Summary */}
        <p className="text-white/70 text-sm leading-relaxed mb-4">{project.description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="tech-badge font-mono"
              style={{ borderColor: `${project.accent}30`, color: project.accent }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div className="p-3.5 rounded-lg border border-white/10 bg-white/[0.02]">
            <p className="text-white/50 text-[11px] font-mono tracking-widest mb-1.5">PROBLEM</p>
            <p className="text-white/70 text-xs leading-relaxed">{project.problem}</p>
          </div>
          <div className="p-3.5 rounded-lg border border-white/10 bg-white/[0.02]">
            <p
              className="text-[11px] font-mono tracking-widest mb-1.5"
              style={{ color: project.accent }}
            >
              SOLUTION
            </p>
            <p className="text-white/70 text-xs leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Expandable Technical Details & Contribution */}
        <div
          id={detailsId}
          className={`grid transition-all duration-300 ease-in-out ${
            expanded ? 'grid-rows-[1fr] opacity-100 mb-5' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden space-y-4 pt-1">
            <div className="p-3.5 rounded-lg border border-white/10 bg-white/[0.02]">
              <p className="text-white/50 text-[11px] font-mono tracking-widest mb-1.5">
                MY CONTRIBUTION
              </p>
              <p className="text-white/75 text-xs leading-relaxed">{project.contribution}</p>
            </div>

            <div>
              <p className="text-white/50 text-[11px] font-mono tracking-widest mb-2.5">
                TECHNICAL FEATURES
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-white/75 text-xs">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: project.accent }}
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-auto pt-3 border-t border-white/10 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-controls={detailsId}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 text-xs font-mono text-white/80 hover:text-white hover:border-white/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
          >
            {expanded ? (
              <>
                Hide Details <ChevronUp size={13} aria-hidden="true" />
              </>
            ) : (
              <>
                Contribution &amp; Features <ChevronDown size={13} aria-hidden="true" />
              </>
            )}
          </button>

          <div className="flex items-center gap-2 ml-auto">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 text-xs font-medium text-white/75 hover:text-white hover:border-white/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            >
              <Github size={13} aria-hidden="true" />
              GitHub
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border font-medium text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                style={{
                  borderColor: `${project.accent}45`,
                  color: project.accent,
                  background: `${project.accent}12`,
                }}
              >
                Live Demo <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>('alumni-connect');

  return (
    <section
      id="projects"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: '#050505' }}
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="section-label">Featured Work</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white/95">
            Things I&apos;ve <span className="gradient-text-blue">built</span>
          </h2>
          <p className="text-white/55 text-sm max-w-md">
            Production-deployed full-stack projects with real problem statements, backend integrations, and clean user workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={i * 120}
              expanded={expandedId === project.id}
              onToggle={() => setExpandedId(expandedId === project.id ? null : project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
