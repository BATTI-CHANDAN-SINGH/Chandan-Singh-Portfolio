import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Layers, Cpu, Code2, Flame } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

type FilterCategory = 'ALL' | 'ANDROID & WEB' | 'IOT & EMBEDDED' | 'AI & COMPUTER VISION';

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('ALL');

  const filterMap: Record<FilterCategory, (proj: Project) => boolean> = {
    'ALL': () => true,
    'ANDROID & WEB': (p) => p.tags.includes('JavaScript') || p.tags.includes('React.js') || p.tags.includes('React') || p.tags.includes('HTML5'),
    'IOT & EMBEDDED': (p) => p.tags.includes('Raspberry Pi 5') || p.tags.includes('Arduino IDE') || p.tags.includes('IoT Nodes') || p.tags.includes('Sensors') || p.tags.includes('Sensors Hub'),
    'AI & COMPUTER VISION': (p) => p.tags.includes('OpenCV') || p.tags.includes('OpenCV SDK') || p.tags.includes('TensorFlow / CNN')
  };

  const filteredProjects = PROJECTS.filter(filterMap[activeFilter]);

  const categories: FilterCategory[] = ['ALL', 'ANDROID & WEB', 'IOT & EMBEDDED', 'AI & COMPUTER VISION'];

  return (
    <section id="projects" className="py-24 md:py-32 border-t border-white/[0.03]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-16">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#a855f7] uppercase">Curated Portfolio</span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-3">Featured Deployments</h2>
            <p className="font-sans text-sm leading-relaxed text-neutral-400 mt-4">
              Explore dynamic workspaces representing real implementations, focusing heavily on low-latency, state synchronization, and render optimization.
            </p>
          </div>

          {/* Filtering Layout */}
          <div className="flex flex-wrap items-center gap-1 bg-white/[0.02] border border-white/[0.04] p-1 rounded-xl">
            {categories.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-[9px] font-bold tracking-widest uppercase transition-colors ${
                    isActive
                      ? 'bg-white text-black'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Project Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.05] bg-[#070709]/60 backdrop-blur-sm transition-all hover:border-white/[0.12]"
                >
                  {/* Decorative card glow */}
                  <div className="pointer-events-none absolute -top-24 -left-24 h-48 w-48 rounded-full bg-brand-primary/5 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  
                  {/* Image wrapper frame */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/30 to-transparent" />
                    
                    {/* Top rating badge */}
                    {project.featured && (
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-brand-primary/[0.15] border border-brand-primary/30 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-brand-primary uppercase">
                        <Sparkles size={10} /> CORE
                      </span>
                    )}
                  </div>

                  {/* Body textual frame */}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-brand-secondary">
                      {project.title}
                    </h3>
                    <p className="mt-3 font-sans text-xs leading-relaxed text-neutral-400">
                      {project.description}
                    </p>

                    {/* Meta stats block */}
                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-b border-white/[0.04] py-3 text-center">
                      {project.metrics.slice(0, 3).map((metric, i) => (
                        <div key={i} className="text-left md:text-center">
                          <span className="block font-mono text-[8px] tracking-wider text-neutral-600 uppercase">
                            {metric.label}
                          </span>
                          <span className="block font-sans text-xs font-bold text-white mt-0.5">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Footer tag pill lists */}
                    <div className="mt-5 flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-white/[0.02] border border-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-neutral-500"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="rounded bg-white/[0.02] border border-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-neutral-500">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Intersecting action trigger */}
                  <div className="p-6 pt-0">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="flex w-full items-center justify-between rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.04] px-4 py-2.5 font-display text-xs font-semibold text-neutral-300 transition-all hover:border-white/10 hover:text-white"
                    >
                      <span>Explore Sandbox</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1 text-neutral-500 group-hover:text-white" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
