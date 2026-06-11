import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Github, Linkedin, Mail, ShieldAlert } from 'lucide-react';
import GlowBackground from './components/GlowBackground';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Resume from './components/Resume';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';
import { Project } from './types';
import { PERSONAL_INFO } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('workspace');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll triggers for active section synchronization and back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back-to-top button
      setShowScrollTop(window.scrollY > 400);

      // Section intersection calculations
      const sections = ['workspace', 'projects', 'skills', 'experience', 'resume', 'contact'];
      let current = 'workspace';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Adjust threshold to sync nav tabs
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen selection:bg-brand-primary/30 selection:text-white">
      {/* Dynamic Cursor Blur Orbs */}
      <GlowBackground />

      {/* Floating active nav top bar */}
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="mx-auto max-w-7xl">
        {/* HERO INTRO */}
        <Hero 
          onBrowseProjects={() => handleNavigate('projects')} 
          onContactMe={() => handleNavigate('contact')} 
        />

        {/* PROJECTS GRID SHOWCASE */}
        <Projects onSelectProject={(proj) => setSelectedProject(proj)} />

        {/* COMPREHENSIVE SKILLS METRICS */}
        <Skills />

        {/* WORK HISTORY TIMELINE */}
        <Experience />

        {/* PROFESSIONAL RESUME DOWNLOAD AND PREVIEW */}
        <Resume />

        {/* CONTACT TERMINAL WITH STORE TABLE */}
        <Contact />
      </main>

      {/* FOOTER BAR */}
      <footer className="border-t border-white/[0.03] bg-[#020203]/80 py-12 px-6 backdrop-blur-sm sm:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row font-mono text-xs text-neutral-500">
          <div className="text-center md:text-left space-y-2">
            <div>
              © {currentYear} {PERSONAL_INFO.name.toUpperCase().replace(' ', '_')} // <span className="text-neutral-400">CHANDANSINGHCODE.COM</span>
            </div>
            <p className="text-[10px] text-neutral-600 max-w-md leading-relaxed">
              No actual bad code was deployed. Engineered with modern responsive benchmarks, lightweight fluid visual shaders and zero performance latency.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a href={PERSONAL_INFO.github} target="_blank" rel="no-referrer" className="hover:text-white transition-colors">
              <Github size={15} />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="no-referrer" className="hover:text-white transition-colors">
              <Linkedin size={15} />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white transition-colors">
              <Mail size={15} />
            </a>
          </div>
        </div>
      </footer>

      {/* DETAILED PROJECT SANDBOX MODALS */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* FLOATING ACTION UTILITY: SCROLL-TO-TOP */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#0c0c0e]/95 text-neutral-400 shadow-xl backdrop-blur transition-all hover:border-brand-primary hover:text-white"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
