import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, Printer, Eye, Briefcase, GraduationCap, 
  Award, FileText, Smartphone, Mail, MapPin, 
  Github, Linkedin, ExternalLink, Code2, Sparkles, CheckCircle2
} from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILLS, CERTIFICATIONS, EXTRA_SECTIONS } from '../data';

type ThemePreview = 'slate-dark' | 'clean-light';

export default function Resume() {
  const [theme, setTheme] = useState<ThemePreview>('slate-dark');
  const [isDownloading, setIsDownloading] = useState(false);
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const resumeRef = useRef<HTMLDivElement>(null);

  const handleCopyLink = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(type);
    setTimeout(() => setCopySuccess(null), 2000);
  };

  // Highly robust self-contained PDF print simulator for single resume block isolation!
  const triggerPdfPrint = () => {
    setIsDownloading(true);
    
    // Create isolated printing container iframe
    const printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.right = '0';
    printFrame.style.bottom = '0';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = 'none';
    document.body.appendChild(printFrame);

    const doc = printFrame.contentWindow?.document || printFrame.contentDocument;
    if (!doc) {
      setIsDownloading(false);
      return;
    }

    // Build responsive standalone A4 print profile matching Batti Chandan Singh's layout
    const originalHtml = `
      <html>
        <head>
          <title>Resume_Batti_Chandan_Singh</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
            @page {
              size: A4;
              margin: 15mm 15mm 15mm 15mm;
            }
            body {
              font-family: 'Inter', sans-serif;
              color: #1e293b;
              background-color: #ffffff;
              margin: 0;
              padding: 0;
              font-size: 11px;
              line-height: 1.5;
            }
            a {
              color: #0284c7;
              text-decoration: none;
            }
            .header-container {
              text-align: center;
              border-bottom: 2px solid #e2e8f0;
              padding-bottom: 12px;
              margin-bottom: 16px;
            }
            .header-name {
              font-size: 22px;
              font-weight: 700;
              letter-spacing: -0.025em;
              color: #0f172a;
              text-transform: uppercase;
              margin: 0 0 4px 0;
            }
            .header-contacts {
              display: flex;
              justify-content: center;
              flex-wrap: wrap;
              gap: 12px;
              font-size: 10px;
              font-family: 'JetBrains Mono', monospace;
              color: #475569;
              margin-top: 6px;
            }
            .section-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 14px;
            }
            .section-block {
              margin-bottom: 4px;
            }
            .section-title {
              font-family: 'Inter', sans-serif;
              font-size: 12px;
              font-weight: 700;
              color: #0f172a;
              text-transform: uppercase;
              letter-spacing: 0.05em;
              border-bottom: 1px solid #cbd5e1;
              padding-bottom: 3px;
              margin-bottom: 8px;
            }
            .job-header {
              display: flex;
              justify-content: space-between;
              font-weight: 600;
              font-size: 11.5px;
              color: #0f172a;
              margin-bottom: 3px;
            }
            .job-subheader {
              display: flex;
              justify-content: space-between;
              color: #475569;
              font-size: 10px;
              margin-bottom: 6px;
              font-family: 'JetBrains Mono', monospace;
            }
            .bullet-points {
              padding-left: 14px;
              margin: 0 0 8px 0;
            }
            .bullet-points li {
              margin-bottom: 4px;
              line-height: 1.4;
              color: #334155;
            }
            .project-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 10px;
            }
            .project-item {
              margin-bottom: 2px;
            }
            .project-header {
              display: flex;
              justify-content: space-between;
              font-weight: 600;
              font-size: 11px;
              color: #0f172a;
              margin-bottom: 2px;
            }
            .skills-table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 4px;
            }
            .skills-row {
              display: flex;
              margin-bottom: 5px;
            }
            .skills-category {
              font-weight: 600;
              width: 180px;
              color: #1e293b;
              flex-shrink: 0;
            }
            .skills-list {
              color: #475569;
              font-family: 'JetBrains Mono', monospace;
              font-size: 10px;
            }
            .badge-grid {
              display: flex;
              flex-wrap: wrap;
              gap: 5px;
              margin-top: 4px;
            }
            .tag {
              background-color: #f1f5f9;
              border: 1px solid #e2e8f0;
              color: #334155;
              padding: 1px 5px;
              border-radius: 3px;
              font-family: 'JetBrains Mono', monospace;
              font-size: 9px;
            }
          </style>
        </head>
        <body>
          <div class="header-container">
            <h1 class="header-name">${PERSONAL_INFO.name}</h1>
            <div class="header-contacts">
              <span>MapPin: ${PERSONAL_INFO.location}</span>
              <span>•</span>
              <span>Mail: ${PERSONAL_INFO.email}</span>
              <span>•</span>
              <span>Phone: ${PERSONAL_INFO.phone}</span>
            </div>
            <div class="header-contacts" style="margin-top: 4px;">
              <span>GitHub: ${PERSONAL_INFO.github}</span>
              <span>•</span>
              <span>LinkedIn: ${PERSONAL_INFO.linkedin}</span>
              <span>•</span>
              <span>LeetCode: ${PERSONAL_INFO.leetcode}</span>
            </div>
          </div>

          <div class="section-grid">
            
            <!-- EDUCATION -->
            <div class="section-block">
              <div class="section-title">Education</div>
              <div class="job-header">
                <span>${EXTRA_SECTIONS.education.institution}</span>
                <span>${EXTRA_SECTIONS.education.duration}</span>
              </div>
              <div class="job-subheader">
                <span>${EXTRA_SECTIONS.education.degree}</span>
                <span>CGPA: ${EXTRA_SECTIONS.education.cgpa} — ${EXTRA_SECTIONS.education.location}</span>
              </div>
            </div>

            <!-- EXPERIENCE -->
            <div class="section-block">
              <div class="section-title">Experience</div>
              ${EXPERIENCES.map(exp => `
                <div style="margin-bottom: 8px;">
                  <div class="job-header">
                    <span>${exp.role}</span>
                    <span>${exp.duration}</span>
                  </div>
                  <div class="job-subheader">
                    <span>${exp.company}</span>
                    <span>${exp.location}</span>
                  </div>
                  <ul class="bullet-points">
                    ${exp.points.map(pt => `<li>${pt}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>

            <!-- PROJECTS -->
            <div class="section-block">
              <div class="section-title">Academic Achievements & Projects</div>
              <div class="project-grid">
                ${PROJECTS.map(proj => `
                  <div class="project-item">
                    <div class="project-header">
                      <span><strong>${proj.title}</strong> — ${proj.role}</span>
                      <span>${proj.duration}</span>
                    </div>
                    <div style="color: #475569; font-size: 10px; margin-bottom: 4px;">
                      <strong>Tech Stack:</strong> ${proj.tags.join(', ')}
                    </div>
                    <div style="color: #334155; margin-bottom: 4px;">
                      ${proj.description} ${proj.longDescription}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- TECHNICAL SKILLS -->
            <div class="section-block">
              <div class="section-title">Technical Competence</div>
              <div class="skills-table">
                <div class="skills-row">
                  <span class="skills-category">Languages / SDKs:</span>
                  <span class="skills-list">Kotlin, Java, Python, JavaScript, SQL, PLSQL, Android SDK</span>
                </div>
                <div class="skills-row">
                  <span class="skills-category">Frameworks / Libraries:</span>
                  <span class="skills-list">Jetpack Compose, React.js, Room Database, SQLite Core, HTML5, CSS3</span>
                </div>
                <div class="skills-row">
                  <span class="skills-category">Computer Science Fundamentals:</span>
                  <span class="skills-list">Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks</span>
                </div>
                <div class="skills-row">
                  <span class="skills-category">Tools & Version Networks:</span>
                  <span class="skills-list">Git, GitHub, GitLab, Visual Studio Code, Thonny, Google Colab, Jira</span>
                </div>
              </div>
            </div>

            <!-- CERTIFICATIONS -->
            <div class="section-block">
              <div class="section-title">Credentials & Certifications</div>
              <ul class="bullet-points" style="margin-bottom: 0;">
                ${CERTIFICATIONS.map(c => `
                  <li><strong>${c.title}</strong>: ${c.description}</li>
                `).join('')}
              </ul>
            </div>

            <!-- EXTRA - RESPONSIBILITIES -->
            <div class="section-block">
              <div class="section-title">Positions of Responsibility</div>
              <ul class="bullet-points" style="margin-bottom: 0;">
                ${EXTRA_SECTIONS.responsibilities.map(r => `
                  <li><strong>${r.role}</strong> (${r.institution}): ${r.points}</li>
                `).join('')}
              </ul>
            </div>

          </div>
        </body>
      </html>
    `;

    doc.open();
    doc.write(originalHtml);
    doc.close();

    // Trigger iframe reload, print, and remove
    setTimeout(() => {
      printFrame.contentWindow?.focus();
      printFrame.contentWindow?.print();
      document.body.removeChild(printFrame);
      setIsDownloading(false);
    }, 1200);
  };

  return (
    <section id="resume" className="py-24 md:py-32 border-t border-white/[0.03]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#a855f7] uppercase">Interactive Dossier</span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-3">Professional Résumé</h2>
            <p className="font-sans text-sm leading-relaxed text-neutral-400 mt-4">
              Explore my structured engineering profiles, review localized academic achievements, or initiate a clean A4 PDF generation.
            </p>
          </div>

          {/* Core Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex bg-white/[0.03] border border-white/[0.08] p-1 rounded-xl mr-2 font-mono text-[10px] shadow-inner">
              <button
                onClick={() => setTheme('slate-dark')}
                className={`rounded-lg px-3.5 py-1.5 font-bold uppercase transition-all duration-200 cursor-pointer ${
                  theme === 'slate-dark'
                    ? 'bg-[#a855f7] text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                Slate Dark
              </button>
              <button
                onClick={() => setTheme('clean-light')}
                className={`rounded-lg px-3.5 py-1.5 font-bold uppercase transition-all duration-200 cursor-pointer ${
                  theme === 'clean-light'
                    ? 'bg-white text-neutral-950 shadow-md'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                Clean White
              </button>
            </div>

            <button
              onClick={triggerPdfPrint}
              disabled={isDownloading}
              className="flex items-center gap-2 rounded-xl bg-[#a855f7] px-5 py-2.5 font-display text-xs font-bold text-white transition-all hover:bg-[#a855f7]/85 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] disabled:opacity-50 select-none"
            >
              <Download size={13} className={isDownloading ? 'animate-bounce' : ''} />
              <span>{isDownloading ? 'Assembling PDF...' : 'Download Resume'}</span>
            </button>
          </div>
        </div>

        {/* Dual-pane Interactive UI */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Column: Quick Navigation & Social Contacts Panel (4 spans) */}
          <div className="space-y-6 lg:col-span-4 select-none">
            {/* Quick Profile Summary Card */}
            <div className="rounded-2xl border border-white/[0.05] bg-[#070709]/60 p-6 space-y-4">
              <span className="font-mono text-[9px] tracking-widest text-[#a855f7] uppercase font-bold">Candidate Specifications</span>
              <h3 className="font-display text-base font-bold text-white">Batti Chandan Singh</h3>
              
              <div className="space-y-3 font-sans text-xs text-neutral-400">
                <div className="flex justify-between items-center py-1.5 border-b border-white/[0.03]">
                  <span>Academic Tenure:</span>
                  <span className="font-mono text-white text-[11px]">2023 - 2027</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-white/[0.03]">
                  <span>B.Tech CGPA:</span>
                  <span className="font-mono text-[#06b6d4] text-[11px] font-bold">8.52 / 10</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-white/[0.03]">
                  <span>Primary Focus:</span>
                  <span className="text-white">Android & Full-Stack</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-white/[0.03]">
                  <span>Cohort Rank:</span>
                  <span className="text-neutral-200">SR University Top-Tier</span>
                </div>
              </div>
            </div>

            {/* Interactive Clipboard Copy Panel */}
            <div className="rounded-2xl border border-white/[0.05] bg-[#070709]/60 p-6 space-y-4">
              <span className="font-mono text-[9px] tracking-widest text-[#06b6d4] uppercase font-bold">Interactive Credentials</span>
              
              <div className="space-y-3">
                {/* Email Box */}
                <div 
                  onClick={() => handleCopyLink(PERSONAL_INFO.email, 'email')}
                  className="group relative flex flex-col p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]/30 hover:border-white/[0.1] hover:bg-white/[0.02] cursor-pointer transition-all"
                >
                  <span className="font-mono text-[8.5px] text-neutral-500 uppercase">Direct Email Address</span>
                  <span className="font-sans text-xs text-white group-hover:text-brand-secondary transition-colors truncate mt-1">
                    {PERSONAL_INFO.email}
                  </span>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-mono text-neutral-600 group-hover:text-brand-secondary">
                    {copySuccess === 'email' ? 'Copied!' : 'Copy'}
                  </div>
                </div>

                {/* Phone Box */}
                <div 
                  onClick={() => handleCopyLink(PERSONAL_INFO.phone, 'phone')}
                  className="group relative flex flex-col p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]/30 hover:border-white/[0.1] hover:bg-white/[0.02] cursor-pointer transition-all"
                >
                  <span className="font-mono text-[8.5px] text-neutral-500 uppercase">Active Phone Line</span>
                  <span className="font-sans text-xs text-white group-hover:text-brand-secondary transition-colors mt-1">
                    {PERSONAL_INFO.phone}
                  </span>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-mono text-neutral-600 group-hover:text-brand-secondary">
                    {copySuccess === 'phone' ? 'Copied!' : 'Copy'}
                  </div>
                </div>

                {/* LeetCode Box */}
                <div 
                  onClick={() => handleCopyLink(PERSONAL_INFO.leetcode, 'leetcode')}
                  className="group relative flex flex-col p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]/30 hover:border-white/[0.1] hover:bg-white/[0.02] cursor-pointer transition-all"
                >
                  <span className="font-mono text-[8.5px] text-neutral-500 uppercase">LeetCode Username</span>
                  <span className="font-mono text-xs text-white group-hover:text-[#a855f7] transition-colors mt-1">
                    Batti-chandan-singh
                  </span>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-mono text-neutral-600 group-hover:text-[#a855f7]">
                    {copySuccess === 'leetcode' ? 'Copied!' : 'Copy Link'}
                  </div>
                </div>
              </div>
            </div>

            {/* Credential Checkmarks Box */}
            <div className="rounded-2xl border border-white/[0.05] bg-[#070709]/60 p-6 space-y-4">
              <span className="font-mono text-[9px] tracking-widest text-[#f43f5e] uppercase font-bold">University & Accolades Code</span>
              <div className="space-y-3 font-sans text-xs text-neutral-400">
                <div className="flex gap-2.5 items-start">
                  <CheckCircle2 size={13} className="text-[#a855f7] shrink-0 mt-0.5" />
                  <span>Google Virtual Intern (Android Cohort)</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <CheckCircle2 size={13} className="text-[#06b6d4] shrink-0 mt-0.5" />
                  <span>NIT Warangal augment certified (ASPIRE Program)</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <CheckCircle2 size={13} className="text-[#f43f5e] shrink-0 mt-0.5" />
                  <span>NIT Jalandhar Summer School EvoML-2025</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>SR University Startup Club Membership Chair</span>
                </div>
              </div>
            </div>

            {/* Help Banner */}
            <div className="rounded-2xl border border-[#a855f7]/10 bg-[#a855f7]/[0.02] p-4 flex gap-3">
              <Sparkles size={16} className="text-[#a855f7] shrink-0 mt-0.5" />
              <p className="font-sans text-[11px] text-neutral-400 leading-relaxed">
                Clicking <strong>Download Resume</strong> triggers Batti Chandan Singh's standalone clean profile print directly inside your browser settings as a PDF file.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Live Preview Canvas (8 spans) */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-white/[0.05] bg-[#020203]/40 p-1 sm:p-2">
              <div 
                ref={resumeRef}
                className={`rounded-xl p-6 sm:p-10 transition-colors duration-300 shadow-2xl h-[720px] overflow-y-auto ${
                  theme === 'slate-dark' 
                    ? 'bg-[#0b0b0e] text-zinc-300' 
                    : 'bg-white text-zinc-800'
                }`}
              >
                
                {/* Header structure */}
                <div className="text-center border-b border-neutral-700/10 pb-6 mb-8">
                  <h3 className={`font-display text-2xl font-extrabold tracking-tight uppercase ${
                    theme === 'slate-dark' ? 'text-white' : 'text-zinc-950'
                  }`}>
                    {PERSONAL_INFO.name}
                  </h3>
                  <div className={`mt-2 font-mono text-xs ${
                    theme === 'slate-dark' ? 'text-[#a855f7]' : 'text-[#a855f7]'
                  }`}>
                    {PERSONAL_INFO.title}
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 mt-4 text-[11px] font-mono opacity-80">
                    <span>{PERSONAL_INFO.location}</span>
                    <span>•</span>
                    <span>{PERSONAL_INFO.email}</span>
                    <span>•</span>
                    <span>{PERSONAL_INFO.phone}</span>
                  </div>
                </div>

                {/* Grid modules list */}
                <div className="space-y-8">
                  
                  {/* EDUCATION BLOCK */}
                  <div>
                    <h4 className={`font-sans text-xs font-bold tracking-widest uppercase border-b pb-2 mb-4 ${
                      theme === 'slate-dark' ? 'text-white border-zinc-800' : 'text-zinc-950 border-zinc-200'
                    }`}>
                      Education
                    </h4>
                    <div className="font-sans text-xs space-y-1">
                      <div className="flex justify-between font-bold">
                        <span className={theme === 'slate-dark' ? 'text-white' : 'text-zinc-900'}>
                          {EXTRA_SECTIONS.education.institution}
                        </span>
                        <span>{EXTRA_SECTIONS.education.duration}</span>
                      </div>
                      <div className="flex justify-between opacity-85">
                        <span>{EXTRA_SECTIONS.education.degree}</span>
                        <span>CGPA: {EXTRA_SECTIONS.education.cgpa}</span>
                      </div>
                      <div className="text-[10px] opacity-60">
                        {EXTRA_SECTIONS.education.location}
                      </div>
                    </div>
                  </div>

                  {/* EXPERIENCE BLOCK */}
                  <div>
                    <h4 className={`font-sans text-xs font-bold tracking-widest uppercase border-b pb-2 mb-4 ${
                      theme === 'slate-dark' ? 'text-white border-zinc-800' : 'text-zinc-950 border-zinc-200'
                    }`}>
                      Work History
                    </h4>
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id} className="space-y-3">
                        <div className="font-sans text-xs">
                          <div className="flex justify-between font-bold">
                            <span className={theme === 'slate-dark' ? 'text-white' : 'text-zinc-900'}>
                              {exp.role}
                            </span>
                            <span>{exp.duration}</span>
                          </div>
                          <div className="flex justify-between opacity-85">
                            <span>{exp.company}</span>
                            <span>{exp.location}</span>
                          </div>
                        </div>

                        <ul className="list-disc pl-5 font-sans text-xs leading-relaxed space-y-2 opacity-80">
                          {exp.points.map((pt, index) => (
                            <li key={index}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* CORE ACADEMIC PROJECTS */}
                  <div>
                    <h4 className={`font-sans text-xs font-bold tracking-widest uppercase border-b pb-2 mb-4 ${
                      theme === 'slate-dark' ? 'text-white border-zinc-800' : 'text-zinc-950 border-zinc-200'
                    }`}>
                      Academic Projects
                    </h4>
                    <div className="space-y-6">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id} className="space-y-2">
                          <div className="flex items-center justify-between font-sans text-xs">
                            <span className={`font-bold ${theme === 'slate-dark' ? 'text-white' : 'text-zinc-900'}`}>
                              {proj.title} <span className="opacity-70 font-normal">({proj.role})</span>
                            </span>
                            <span className="font-mono text-[10px]">{proj.duration}</span>
                          </div>
                          <div className="font-mono text-[10px] text-neutral-500">
                            <strong>Tech:</strong> {proj.tags.join(', ')}
                          </div>
                          <p className="font-sans text-xs leading-relaxed opacity-85">
                            {proj.longDescription}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TECHNICAL SKILLS TABLE */}
                  <div>
                    <h4 className={`font-sans text-xs font-bold tracking-widest uppercase border-b pb-2 mb-4 ${
                      theme === 'slate-dark' ? 'text-white border-zinc-800' : 'text-zinc-950 border-zinc-200'
                    }`}>
                      Technical Skills
                    </h4>
                    <div className="font-sans text-xs space-y-3">
                      <div className="grid grid-cols-[160px_1fr] gap-4">
                        <span className="font-bold opacity-80">Programming languages:</span>
                        <span className="opacity-90">Kotlin, Java, Python, SQL, PLSQL</span>
                      </div>
                      <div className="grid grid-cols-[160px_1fr] gap-4">
                        <span className="font-bold opacity-80">Libraries & Frameworks:</span>
                        <span className="opacity-90">Jetpack Compose, React.js, Room Database, SQLite Core, HTML5, CSS3</span>
                      </div>
                      <div className="grid grid-cols-[160px_1fr] gap-4">
                        <span className="font-bold opacity-80">Coursework:</span>
                        <span className="opacity-90">Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks</span>
                      </div>
                      <div className="grid grid-cols-[160px_1fr] gap-4">
                        <span className="font-bold opacity-80">Tools & Version networks:</span>
                        <span className="opacity-90">Git, GitHub, GitLab, VS Code, Thonny, Google Colab, Jira</span>
                      </div>
                    </div>
                  </div>

                  {/* CERTIFICATIONS */}
                  <div>
                    <h4 className={`font-sans text-xs font-bold tracking-widest uppercase border-b pb-2 mb-4 ${
                      theme === 'slate-dark' ? 'text-white border-zinc-800' : 'text-zinc-950 border-zinc-200'
                    }`}>
                      Certifications
                    </h4>
                    <ul className="list-disc pl-5 font-sans text-xs space-y-2 opacity-85">
                      {CERTIFICATIONS.map((c, i) => (
                        <li key={i}>
                          <strong>{c.title}</strong>: {c.description}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* POSITIONS OF RESPONSIBILITY */}
                  <div>
                    <h4 className={`font-sans text-xs font-bold tracking-widest uppercase border-b pb-2 mb-4 ${
                      theme === 'slate-dark' ? 'text-white border-zinc-800' : 'text-zinc-950 border-zinc-200'
                    }`}>
                      Positions of Responsibility
                    </h4>
                    <ul className="list-disc pl-5 font-sans text-xs space-y-2 opacity-85">
                      {EXTRA_SECTIONS.responsibilities.map((r, i) => (
                        <li key={i}>
                          <strong>{r.role}</strong> ({r.institution}): {r.points}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
