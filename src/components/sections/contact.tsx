'use client';
import { useRef, useEffect, useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Instagram,
  MapPin,
  Copy,
  Check,
  Send,
  Code,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import MagneticButton from '@/components/ui/magnetic-button';
import { contactSchema } from '@/lib/contact-schema';

const EMAIL = 'manthanilake@gmail.com';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const { toast } = useToast();
  const sectionRef = useRef<HTMLElement>(null);
  const submittingRef = useRef(false);
  const formLoadedAtRef = useRef<number>(Date.now());

  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({
    type: 'idle',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast({ title: 'Email copied!', description: EMAIL });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: 'Copy failed',
        description: `Please copy manually: ${EMAIL}`,
        variant: 'destructive',
      });
    }
  };

  const handleFieldChange = (field: 'name' | 'email' | 'message' | 'website', value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== 'website' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || sending) return;

    const parsed = contactSchema.safeParse({
      ...form,
      startedAt: formLoadedAtRef.current,
    });

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      });
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    setErrors({});
    setStatus({ type: 'idle' });
    submittingRef.current = true;
    setSending(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          website: parsed.data.website,
          startedAt: formLoadedAtRef.current,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        const errMsg =
          data?.error || 'Could not send your message. Please try again or email directly.';
        setStatus({ type: 'error', message: errMsg });
        toast({
          title: 'Message not sent',
          description: errMsg,
          variant: 'destructive',
        });
        return;
      }

      setForm({ name: '', email: '', message: '', website: '' });
      formLoadedAtRef.current = Date.now();
      setStatus({
        type: 'success',
        message: 'Message sent. Thanks for reaching out!',
      });
      toast({
        title: 'Message sent!',
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
    } catch {
      const errMsg = 'Network error while sending message. Please check your connection and try again.';
      setStatus({ type: 'error', message: errMsg });
      toast({
        title: 'Network error',
        description: errMsg,
        variant: 'destructive',
      });
    } finally {
      submittingRef.current = false;
      setSending(false);
    }
  };

  const socials = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/CODEWITH-Manthan', handle: '@CODEWITH-Manthan' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/manthan-s-ilake-131210370', handle: 'manthan-s-ilake' },
    { icon: Code, label: 'LeetCode', href: 'https://leetcode.com/u/Manthan_Ilake/', handle: 'Manthan_Ilake' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/_manthannnnn_27', handle: '@_manthannnnn_27' },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-16 md:py-24 pb-28 relative overflow-hidden"
      style={{ background: '#050505' }}
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div
            style={{
              transition: 'opacity 0.7s ease, transform 0.7s ease',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
            }}
            className="mb-10 md:mb-12"
          >
            <div className="section-label">Get in Touch</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white/95 mb-4">
              Let&apos;s Build <span className="gradient-text-blue">Something Great</span>
            </h2>
            <p className="text-white/60 text-base max-w-2xl leading-relaxed">
              Third-year Electronics &amp; Computer Science Engineering student open to Software Development Engineer (SDE) and Full Stack Developer internships and fresher placement roles.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left — Contact Form */}
            <div
              className="lg:col-span-7 bento-card"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
                transition: 'all 0.7s 0.1s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <p className="section-label" style={{ marginBottom: '1.25rem' }}>
                Send a Message
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => handleFieldChange('website', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-white/65 mb-1.5">
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    disabled={sending}
                    value={form.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="contact-input"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-xs text-red-400 mt-1.5">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-white/65 mb-1.5">
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    disabled={sending}
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="contact-input"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="text-xs text-red-400 mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-white/65 mb-1.5">
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    disabled={sending}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Tell me about the role, project, or opportunity..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="contact-input resize-y min-h-[110px]"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-xs text-red-400 mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status.type === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2.5 p-3 rounded-lg border border-success/30 bg-success/10 text-success text-sm"
                  >
                    <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-300 text-sm"
                  >
                    <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-medium text-sm text-white transition-all disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E10]"
                  style={{
                    background: 'linear-gradient(135deg, #4F8CFF, #8B5CF6)',
                  }}
                >
                  {sending ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right — Direct Info & Socials */}
            <div
              className="lg:col-span-5 space-y-4"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
                transition: 'all 0.7s 0.2s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              {/* Availability */}
              <div className="bento-card">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="online-dot" aria-hidden="true" />
                  <span className="text-success text-sm font-medium">Open to SDE &amp; Full Stack Roles</span>
                </div>
                <p className="text-white/55 text-xs leading-relaxed">
                  3rd-year B.E. Electronics &amp; Computer Science student · Available for internships &amp; placement opportunities
                </p>
              </div>

              {/* Email */}
              <div className="bento-card">
                <p className="section-label" style={{ margin: 0, marginBottom: '0.5rem' }}>
                  Direct Email
                </p>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Mail size={14} className="text-electric flex-shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-white/80 text-sm hover:text-white transition-colors truncate"
                    >
                      {EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="p-2 border border-white/10 rounded-lg text-white/60 hover:text-white hover:border-white/25 transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={13} className="text-success" /> : <Copy size={13} />}
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="bento-card">
                <div className="flex items-center gap-2.5">
                  <MapPin size={15} className="text-white/55 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-white/80 text-sm">Mumbai, India</p>
                    <p className="text-white/50 text-xs">Thane (W), Maharashtra</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-1">
                {socials.map((s) => (
                  <MagneticButton key={s.label} className="w-full flex">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bento-card flex-1 flex items-center gap-3 no-underline hover:border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                    >
                      <s.icon size={15} className="text-white/60 flex-shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-white/80 text-xs font-medium">{s.label}</p>
                        <p className="text-white/45 text-xs truncate">{s.handle}</p>
                      </div>
                    </a>
                  </MagneticButton>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
