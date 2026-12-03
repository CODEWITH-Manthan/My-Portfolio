import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import TechStackSection from '@/components/sections/tech-stack';
import GitHubDashboard from '@/components/sections/github-dashboard';
import ProjectsSection from '@/components/sections/projects';
import TimelineSection from '@/components/sections/timeline';
import ContactSection from '@/components/sections/contact';

export default function Home() {
  return (
    <div style={{ background: '#050505' }}>
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <GitHubDashboard />
      <ProjectsSection />
      <TimelineSection />
      <ContactSection />
    </div>
  );
}
