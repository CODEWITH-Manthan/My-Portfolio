'use client';
import { useEffect, useState, useCallback, useRef } from 'react';
import { Home, User, Cpu, BarChart2, Briefcase, Clock, Mail, X } from 'lucide-react';

const COMMANDS = [
  { label: 'Home', id: 'home', icon: Home, shortcut: '1' },
  { label: 'About', id: 'about', icon: User, shortcut: '2' },
  { label: 'Skills', id: 'skills', icon: Cpu, shortcut: '3' },
  { label: 'Stats', id: 'stats', icon: BarChart2, shortcut: '4' },
  { label: 'Projects', id: 'projects', icon: Briefcase, shortcut: '5' },
  { label: 'Timeline', id: 'timeline', icon: Clock, shortcut: '6' },
  { label: 'Contact', id: 'contact', icon: Mail, shortcut: '7' },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const filtered = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setSelected(0);
    lastFocusedRef.current?.focus?.();
    lastFocusedRef.current = null;
  }, []);

  const navigate = useCallback(
    (id: string) => {
      close();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    },
    [close]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            lastFocusedRef.current = document.activeElement as HTMLElement | null;
            return true;
          }
          lastFocusedRef.current?.focus?.();
          lastFocusedRef.current = null;
          setQuery('');
          setSelected(0);
          return false;
        });
        return;
      }

      if (!open) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? Math.min(s + 1, filtered.length - 1) : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        navigate(filtered[selected].id);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, selected, filtered, navigate, close]);

  if (!open) return null;

  return (
    <div
      className="command-overlay px-4"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Section quick navigation"
    >
      <div className="command-box" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center px-4 border-b border-white/10">
          <span className="text-white/40 mr-3 text-xs font-mono" aria-hidden="true">
            ⌘K
          </span>
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            placeholder="Jump to section..."
            className="command-input"
            aria-label="Search sections"
          />
          <button
            type="button"
            onClick={close}
            className="text-white/50 hover:text-white transition-colors p-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            aria-label="Close navigation dialog"
          >
            <X size={14} />
          </button>
        </div>
        <div className="py-2 max-h-64 overflow-y-auto" role="listbox" aria-label="Sections">
          {filtered.length === 0 ? (
            <p className="text-white/50 text-sm px-4 py-3">No matching sections</p>
          ) : (
            filtered.map((cmd, i) => (
              <button
                type="button"
                key={cmd.id}
                role="option"
                aria-selected={i === selected}
                onClick={() => navigate(cmd.id)}
                className={`command-item w-full text-left ${i === selected ? 'selected' : ''}`}
              >
                <cmd.icon size={14} className="flex-shrink-0" aria-hidden="true" />
                <span className="flex-1">{cmd.label}</span>
                <span className="text-white/40 text-xs border border-white/10 px-1.5 py-0.5 rounded font-mono">
                  {cmd.shortcut}
                </span>
              </button>
            ))
          )}
        </div>
        <div className="px-4 py-2 border-t border-white/10 flex items-center gap-4 text-white/45 text-xs font-mono">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span className="ml-auto">ESC close</span>
        </div>
      </div>
    </div>
  );
}
