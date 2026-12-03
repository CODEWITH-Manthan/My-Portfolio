'use client';
import { useEffect, useState } from 'react';
import { Home, User, Cpu, BarChart2, Briefcase, Clock, Mail } from 'lucide-react';

const sections = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'stats', label: 'Stats', icon: BarChart2 },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function FloatingDock() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);

    const observers = sections.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      return obs;
    });

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observers.forEach((o) => o?.disconnect());
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="floating-dock"
      style={{ transform: `translateX(-50%) scale(${scrolled ? 0.96 : 1})` }}
      aria-label="Section navigation"
    >
      {sections.map(({ id, label, icon: Icon }) => (
        <button
          type="button"
          key={id}
          onClick={() => scrollTo(id)}
          className={`dock-item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
            active === id ? 'active' : ''
          }`}
          aria-label={`Navigate to ${label}`}
          aria-current={active === id ? 'true' : undefined}
          title={label}
        >
          <Icon size={14} aria-hidden="true" />
          <span className="hidden sm:block">{label}</span>
        </button>
      ))}
    </nav>
  );
}
