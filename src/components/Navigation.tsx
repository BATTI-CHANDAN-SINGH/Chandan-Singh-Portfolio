import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface NavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navigation({ activeSection, onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Workspace', id: 'workspace' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Résumé', id: 'resume' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${
      isScrolled 
        ? 'border-b border-white/[0.06] bg-[#020203]/70 backdrop-blur-md py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
        {/* LOGO */}
        <button 
          onClick={() => handleItemClick('workspace')}
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-white"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] transition-colors group-hover:border-brand-primary group-hover:bg-brand-primary/[0.04]">
            <Terminal size={15} className="text-white transition-colors group-hover:text-brand-primary" />
          </div>
          <span className="relative">
            {PERSONAL_INFO.name.toUpperCase()}
            <span className="text-brand-primary font-bold">.BCS</span>
            <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-brand-primary transition-all duration-300 group-hover:w-full" />
          </span>
        </button>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-1.5 rounded-full border border-white/[0.05] bg-white/[0.02] p-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`relative px-4 py-1.5 font-sans text-xs font-medium tracking-wide transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 -z-10 rounded-full border border-brand-primary/20 bg-brand-primary/[0.08]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* SOCIAL LINK BADGES / CALL TO ACTION */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="no-referrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-neutral-400 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
            id="nav-github-link"
          >
            <Github size={15} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="no-referrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-neutral-400 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
            id="nav-linkedin-link"
          >
            <Linkedin size={15} />
          </a>
          <button
            onClick={() => handleItemClick('contact')}
            className="group flex items-center gap-2 rounded-lg border border-brand-primary/30 bg-brand-primary/[0.05] px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-primary transition-all duration-300 hover:border-brand-primary hover:bg-brand-primary/[0.15] hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]"
          >
            <span>Let's Build</span>
            <Mail size={13} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* MOBILE TRIGGER */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-white md:hidden"
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 z-40 w-full border-b border-white/[0.06] bg-[#020203]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4 px-8 py-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`flex items-center justify-between text-left py-2 font-display text-sm font-medium tracking-wide transition-colors ${
                      isActive ? 'text-brand-primary' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-mono text-neutral-600">/ 0{navItems.indexOf(item) + 1}</span>
                  </button>
                );
              })}
              <div className="mt-4 flex items-center gap-4 border-t border-white/[0.06] pt-5">
                <a
                  href={PERSONAL_INFO.github}
                  className="flex items-center gap-2 font-mono text-xs text-neutral-400"
                >
                  <Github size={14} /> Github
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  className="flex items-center gap-2 font-mono text-xs text-neutral-400"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
                <button
                  onClick={() => handleItemClick('contact')}
                  className="ml-auto rounded-lg bg-brand-primary px-4 py-2 font-display text-xs font-semibold text-white"
                >
                  Contact
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
