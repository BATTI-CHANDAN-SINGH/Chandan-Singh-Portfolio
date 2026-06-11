import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Mail, ArrowRight, ShieldCheck, Sparkles, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onBrowseProjects: () => void;
  onContactMe: () => void;
}

export default function Hero({ onBrowseProjects, onContactMe }: HeroProps) {
  const [typedTitle, setTypedTitle] = useState('');
  const [phase, setPhase] = useState(0); 
  const specialties = ['Android Applications', 'Full-Stack Web Systems', 'IoT & Embedded Systems', 'Data Structures & Algorithms'];

  useEffect(() => {
    let currentText = '';
    let isDeleting = false;
    let idx = 0;
    let charIdx = 0;
    let timer: NodeJS.Timeout;

    const tick = () => {
      const fullTxt = specialties[idx];
      if (isDeleting) {
        currentText = fullTxt.substring(0, currentText.length - 1);
      } else {
        currentText = fullTxt.substring(0, currentText.length + 1);
      }

      setTypedTitle(currentText);

      let delta = 100 - Math.random() * 40;
      if (isDeleting) delta /= 2;

      if (!isDeleting && currentText === fullTxt) {
        delta = 1600; // Stay at end
        isDeleting = true;
      } else if (isDeleting && currentText === '') {
        isDeleting = false;
        idx = (idx + 1) % specialties.length;
        delta = 450; // Pause before writing
      }

      timer = setTimeout(tick, delta);
    };

    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="workspace" className="relative flex min-h-screen items-center justify-center pt-24 pb-16 md:pt-32">
      {/* Visual background center glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/5 blur-[160px]" />

      <div className="mx-auto max-w-5xl px-6 text-center md:px-12">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-primary/[0.04] px-4 py-1.5 font-mono text-[11px] tracking-widest text-brand-primary uppercase"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-primary opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-primary"></span>
          </span>
          {PERSONAL_INFO.availability}
        </motion.div>

        {/* Display Typography Header */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {PERSONAL_INFO.name}
        </motion.h1>

        {/* Dynamic Typist Specialties */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 flex h-8 items-center justify-center font-mono text-xs font-semibold tracking-wider text-brand-secondary uppercase sm:text-sm md:text-base"
        >
          <Code2 size={16} className="mr-2 text-brand-secondary/70 animate-pulse" />
          <span>{typedTitle}</span>
          <span className="ml-1 h-4 w-[2px] bg-brand-secondary animate-blink" />
        </motion.div>

        {/* Subtitle bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-6 max-w-2xl font-sans text-sm leading-relaxed text-neutral-400 sm:text-base md:text-lg"
        >
          {PERSONAL_INFO.bio}
        </motion.p>

        {/* Quick Action Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={onBrowseProjects}
            className="group flex w-full items-center justify-center gap-2 rounded-lg bg-white px-7 py-3 font-display text-xs font-bold text-black transition-all hover:bg-neutral-200 sm:w-auto"
          >
            <span>Explore Workspace</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
          
          <button
            onClick={onContactMe}
            className="group flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-7 py-3 font-display text-xs font-bold text-white transition-all hover:bg-white/[0.08] sm:w-auto"
          >
            <Mail size={14} className="text-neutral-400 group-hover:text-white" />
            <span>Get in Touch</span>
          </button>
        </motion.div>

        {/* Bottom Bento quick statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.01]/50 backdrop-blur-sm p-6 transition-all hover:border-white/[0.08]">
            <span className="font-display text-3xl font-bold text-white">8.52 / 10</span>
            <span className="mt-1 font-mono text-[10px] tracking-widest text-neutral-500 uppercase">Current B.Tech CGPA</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.01]/50 backdrop-blur-sm p-6 transition-all hover:border-white/[0.08]">
            <span className="font-display text-3xl font-bold text-white">Google Intern</span>
            <span className="mt-1 font-mono text-[10px] tracking-widest text-neutral-500 uppercase">Android Dev Cohort</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.01]/50 backdrop-blur-sm p-6 transition-all hover:border-white/[0.08]">
            <span className="font-display text-3xl font-bold text-white">4 Certified</span>
            <span className="mt-1 font-mono text-[10px] tracking-widest text-neutral-500 uppercase">NIT & Coursera Nodes</span>
          </div>
        </motion.div>

        {/* Soft scrolling signpost */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="mt-16 flex flex-col items-center gap-1.5 text-neutral-600 hover:text-neutral-400"
        >
          <span className="font-mono text-[9px] tracking-widest uppercase">Scroll to Descend</span>
          <ArrowDown size={12} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
