import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCES } from '../data';
import { Experience as ExperienceType } from '../types';

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>('google-android-intern');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-24 md:py-32 border-t border-white/[0.03]">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-center mx-auto">
          <span className="font-mono text-xs font-semibold tracking-widest text-brand-primary uppercase">Milestone Journals</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-3">Professional Chronology</h2>
          <p className="font-sans text-sm leading-relaxed text-neutral-400 mt-4">
            Explore my professional engineering milestones, virtual team contributions, and modern mobile Android releases.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-white/[0.04] pl-6 sm:pl-10 space-y-8">
          {EXPERIENCES.map((exp, index) => {
            const isExpanded = expandedId === exp.id;

            return (
              <div key={exp.id} className="relative group">
                {/* Timeline node selector circle */}
                <div className="absolute -left-[33px] sm:-left-[49px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#020203] border-2 border-white/[0.1] transition-colors group-hover:border-brand-primary">
                  <div className={`h-1.5 w-1.5 rounded-full ${isExpanded ? 'bg-brand-primary' : 'bg-neutral-600'}`} />
                </div>

                {/* Main Card Frame */}
                <div className="rounded-2xl border border-white/[0.04] bg-[#070709]/40 backdrop-blur-sm p-6 transition-all hover:border-white/[0.08]">
                  <div 
                    onClick={() => toggleExpand(exp.id)}
                    className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between cursor-pointer select-none"
                    id={`exp-card-${exp.id}`}
                  >
                    <div>
                      {/* Job title & company name */}
                      <h3 className="font-display text-base font-bold text-white sm:text-lg group-hover:text-brand-primary transition-colors">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-brand-primary tracking-wide">
                        <span className="font-bold text-neutral-200">{exp.company}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Expand triggers / metadata panel */}
                    <div className="flex items-center justify-between sm:justify-end gap-4 min-w-[120px]">
                      <span className="font-mono text-[10px] text-neutral-500 flex items-center gap-1">
                        <Calendar size={11} className="text-neutral-600" /> {exp.duration}
                      </span>
                      <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-neutral-400 transition-colors hover:bg-white/[0.06] hover:text-white">
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* Expanding Accomplishment Drawer */}
                  <motion.div
                    initial={false}
                    animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 border-t border-white/[0.04] pt-6 space-y-4">
                      {/* Highlight summary phrase */}
                      <p className="font-sans text-xs italic text-neutral-300">
                        {exp.description}
                      </p>

                      {/* Achievement bullet points */}
                      <ul className="space-y-3 pl-1">
                        {exp.points.map((point, k) => (
                          <li key={k} className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-neutral-400">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-primary" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technical tag microchip grids */}
                      <div className="flex flex-wrap gap-1 pt-3">
                        {exp.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-md border border-brand-primary/10 bg-brand-primary/[0.02] px-2 py-0.5 font-mono text-[9px] text-brand-primary"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
