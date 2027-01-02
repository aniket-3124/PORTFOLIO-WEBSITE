import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSectionOne } from './components/WorkSectionOne';
import { WorkSectionTwo } from './components/WorkSectionTwo';
import { WorkSectionMisc } from './components/WorkSectionMisc';
import { DaylightStudy } from './components/DaylightStudy';
import { EnvironmentVisualization } from './components/EnvironmentVisualization';
import { Process } from './components/Process';
import { Software } from './components/Software';
import { About } from './components/About';
import { ProjectEnquiry } from './components/ProjectEnquiry';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { PortfolioItem } from './data/portfolioData';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling via Lenis (respects prefers-reduced-motion & pauses inside modals)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      anchors: {
        offset: -76,
      },
      prevent: (node) => node.closest('[role="dialog"]') !== null,
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (selectedProject) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedProject]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'home',
        'featured-one',
        'featured-two',
        'miscellaneous',
        'daylight-study',
        'environment-visualization',
        'process',
        'software',
        'about',
        'contact',
      ];
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative bg-charcoal text-limestone min-h-screen selection:bg-terracotta selection:text-limestone font-sans">
      {/* Global Hero Environment Background + WCAG 2.2 AA Contrast Scrim */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src="/renders/forest-2.png"
          alt=""
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div className="absolute inset-0 bg-[#222421]/[0.72]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(255,255,255,0.06) 0%, rgba(16,18,15,0.28) 100%)',
          }}
        />
      </div>

      <div className="relative z-10">
        {/* 00: Global Sticky & Accessible Navigation */}
        <Navbar activeSection={activeSection} />

      <main id="main-content">
        {/* 01: Hero Section */}
        <Hero />

        {/* 02: Featured Work — First Project Section (Exactly 4 Works, Tiles 01–04) */}
        <WorkSectionOne onSelectProject={setSelectedProject} />

        {/* 03: Featured Work — Second Project Section (Exactly 4 Additional Works, Tiles 05–08) */}
        <WorkSectionTwo onSelectProject={setSelectedProject} />

        {/* 04: Miscellaneous Work — Third Project Section (Exactly 8 Additional Works, Tiles 09–16) */}
        <WorkSectionMisc onSelectProject={setSelectedProject} />

        {/* 03: Interactive Lighting Study (Inspired by time-of-day experience) */}
        <DaylightStudy />

        {/* 04: Environment Visualization */}
        <EnvironmentVisualization onSelectProject={setSelectedProject} />

        {/* 05: Approach or Process */}
        <Process />

        {/* 06: Tools of the Trade */}
        <Software />

        {/* 07: About & Qualifications */}
        <About />

        {/* 08: Contact & Project Enquiry */}
        <ProjectEnquiry />
      </main>

      {/* Footer */}
      <Footer />

      {/* Accessible Case Study / Detail Modal */}
      <ProjectModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      </div>
    </div>
  );
}

export default App;
