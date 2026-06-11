import { motion } from 'motion/react';
import { X, ExternalLink, Github, Sparkles, Code, Compass, Calendar } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Semi-transparent blur overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative z-10 flex h-[85vh] w-full max-w-4xl flex-col rounded-2xl border border-white/[0.08] bg-[#0c0c0e] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]"
      >
        {/* Top absolute controls */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-black/50 text-neutral-400 backdrop-blur-md transition-colors hover:bg-black/80 hover:text-white"
        >
          <X size={15} />
        </button>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {/* HD Hero cover image */}
          <div className="relative h-48 w-full sm:h-72">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-transparent to-black/30 z-10" />
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            {/* Top highlight indicator badge */}
            {project.featured && (
              <span className="absolute bottom-4 left-6 z-10 inline-flex items-center gap-1 rounded-full bg-brand-primary px-3 py-1 font-mono text-[10px] tracking-widest text-white uppercase">
                <Sparkles size={10} /> Featured Deployment
              </span>
            )}
          </div>

          {/* Content panel */}
          <div className="px-6 py-6 sm:px-10">
            {/* Title & Metadata row */}
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{project.title}</h2>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <Compass size={13} className="text-brand-secondary" /> {project.role}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} /> {project.duration}
                  </span>
                </div>
              </div>

              {/* Action trigger links */}
              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="no-referrer"
                    className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 font-display text-xs font-bold text-neutral-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <Github size={13} /> Codebase
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="no-referrer"
                    className="flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 font-display text-xs font-bold text-black transition-colors hover:bg-neutral-200"
                  >
                    <span>Launch</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>

            {/* Main Long Description write-up */}
            <div className="mt-8 border-t border-white/[0.06] pt-8">
              <h3 className="font-display text-sm font-semibold tracking-wide text-neutral-300 uppercase">Architecture Overview</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-400 sm:text-base">
                {project.longDescription}
              </p>
            </div>

            {/* Performance metrics micro grid */}
            {project.metrics.length > 0 && (
              <div className="mt-8">
                <h3 className="font-display text-sm font-semibold tracking-wide text-neutral-300 uppercase">Performance Audits</h3>
                <div className="mt-3 grid grid-cols-3 gap-3 md:gap-4">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="rounded-xl border border-white/[0.04] bg-white/[0.01] p-4 text-center">
                      <span className="block text-lg font-bold text-white sm:text-xl md:text-2xl">{metric.value}</span>
                      <span className="mt-1 block font-mono text-[9px] tracking-wider text-neutral-500 uppercase">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stack chips */}
            <div className="mt-10 border-t border-white/[0.06] pt-10">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-semibold tracking-wide text-neutral-300 uppercase">
                <Code size={13} className="text-brand-primary" /> Integrated Technologies
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.05] bg-white/[0.02] px-3 py-1 font-mono text-xs text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
