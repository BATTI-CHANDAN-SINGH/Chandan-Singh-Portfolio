import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Database, Cpu, Wrench, Sparkles } from 'lucide-react';
import { SKILLS } from '../data';
import { Skill } from '../types';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'frontend' | 'backend' | 'systems' | 'tools'>('frontend');
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);

  const categories = [
    { id: 'frontend' as const, label: 'Client Frameworks', icon: Layers, description: 'Forging performant client architectures and smooth design systems.' },
    { id: 'backend' as const, label: 'Server & Databases', icon: Database, description: 'Developing scalable, secure APIs and database persistence models.' },
    { id: 'systems' as const, label: 'Low Level & Systems', icon: Cpu, description: 'Optimizing low-latency loops, layouts, and graphic simulations.' },
    { id: 'tools' as const, label: 'Workflows & DevOps', icon: Wrench, description: 'Automating builds, testing suites, and redundant pipeline clouds.' },
  ];

  const filteredSkills = SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 md:py-32 border-t border-white/[0.03]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="font-mono text-xs font-semibold tracking-widest text-brand-secondary uppercase">Competence Spectrum</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-3">Technical Systems</h2>
          <p className="font-sans text-sm leading-relaxed text-neutral-400 mt-4">
            Curated list of technical stack proficiencies, specializing in robust typesystems, client-side simulations, and lightning-fast package builds.
          </p>
        </div>

        {/* Bento Board Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Category Selector Column (5 spans) */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                    isActive
                      ? 'border-brand-secondary/40 bg-brand-secondary/[0.04]'
                      : 'border-white/[0.04] bg-white/[0.01] hover:border-white/[0.08] hover:bg-white/[0.02]'
                  }`}
                >
                  <div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isActive
                      ? 'border-brand-secondary bg-brand-secondary/[0.08] text-brand-secondary'
                      : 'border-white/[0.08] bg-white/[0.02] text-neutral-400 group-hover:text-white'
                  }`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className={`font-display text-sm font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-neutral-400 group-hover:text-white'
                    }`}>
                      {cat.label}
                    </h3>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-500">
                      {cat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Skills Inventory Grid (7 spans) */}
          <div className="rounded-2xl border border-white/[0.05] bg-[#070709]/40 backdrop-blur-sm p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/[0.05] pb-4 mb-6">
              <span className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase">INVENTORY METRICS</span>
              <span className="inline-flex items-center gap-1 font-mono text-[9px] text-brand-secondary uppercase">
                <Sparkles size={10} /> Hover for specification
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {filteredSkills.map((skill) => {
                return (
                  <div
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="relative cursor-help rounded-xl border border-white/[0.04] bg-white/[0.01] p-4 transition-all hover:border-white/10 hover:bg-white/[0.03]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-xs font-semibold text-white">{skill.name}</span>
                      <span className="font-mono text-[10px] text-brand-secondary">{skill.percentage}%</span>
                    </div>

                    {/* Progress slider bar */}
                    <div className="relative mt-3 h-1 w-full rounded-full bg-neutral-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.percentage}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full bg-brand-secondary"
                      />
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[9px] font-mono text-neutral-500">
                      <span>LEVEL / {skill.level.toUpperCase()}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Micro details drawer / prompt overlay */}
            <div className="mt-6 min-h-[70px] rounded-xl border border-white/[0.04] bg-white/[0.01]/50 p-4 font-mono text-xs text-neutral-400">
              {hoveredSkill ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={hoveredSkill.name}
                  className="space-y-1.5"
                >
                  <div className="font-sans text-xs font-bold text-white uppercase">{hoveredSkill.name} SPEC:</div>
                  <div className="text-[11px] leading-relaxed text-neutral-400">{hoveredSkill.description}</div>
                </motion.div>
              ) : (
                <div className="flex h-full items-center justify-center text-center text-neutral-600 text-[11px] py-2">
                  [ HOVER OVER A SKILL UNIT TO LOAD ARCHITECTURE PROTOCOL DETAILS ]
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
