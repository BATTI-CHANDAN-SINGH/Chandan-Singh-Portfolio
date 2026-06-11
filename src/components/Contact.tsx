import React, { useState, useEffect, FormEvent } from 'react';
import { Send, CheckCircle, Mail, MapPin, Github, Linkedin, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { ContactMessage } from '../types';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // local messages state to display submissions logged
  const [savedMessages, setSavedMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    const loaded = localStorage.getItem('singh_portfolio_messages');
    if (loaded) {
      try {
        setSavedMessages(JSON.parse(loaded));
      } catch (err) {
        console.error('Error loading stored messages');
      }
    }
  }, []);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Name identifier is required.';
    if (!email.trim()) {
      errs.email = 'Email channel address is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Format must correspond to standard protocols (e.g. user@domain.com).';
    }
    if (!subject.trim()) errs.subject = 'Subject heading index is required.';
    if (!message.trim()) errs.message = 'Core stream message payload cannot be empty.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800)); // Smooth hardware network delay simulation

    const newMessage: ContactMessage = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      subject,
      message,
      timestamp: new Date().toLocaleTimeString(),
      unread: true,
    };

    const updated = [newMessage, ...savedMessages];
    localStorage.setItem('singh_portfolio_messages', JSON.stringify(updated));
    setSavedMessages(updated);

    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setIsSubmitting(false);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  const clearMessages = () => {
    if (confirm('Clear message stream history?')) {
      localStorage.removeItem('singh_portfolio_messages');
      setSavedMessages([]);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-white/[0.03] pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="font-mono text-xs font-semibold tracking-widest text-brand-accent uppercase">Communications Node</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-3">Initiate Stream Connection</h2>
          <p className="font-sans text-sm leading-relaxed text-neutral-400 mt-4">
            Get in touch to construct performant client states of any volume. Use the channels below or emit an inline message immediately.
          </p>
        </div>

        {/* Form and info split grids */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left information list (5 spans) */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.05] bg-white/[0.01]/50 p-6 md:p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-accent/25 bg-brand-accent/[0.04] text-brand-accent animate-pulse">
                  <Mail size={16} />
                </div>
                <div>
                  <h3 className="font-display text-xs font-bold tracking-widest text-neutral-400 uppercase">DIRECT MAIL CHANNELS</h3>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="mt-1.5 block font-mono text-sm text-white hover:text-brand-accent transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-neutral-400">
                  <MapPin size={16} />
                </div>
                <div>
                  <h3 className="font-display text-xs font-bold tracking-widest text-neutral-400 uppercase">LOCATIONAL NODE</h3>
                  <p className="mt-1.5 block font-sans text-sm text-neutral-300">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick social hubs */}
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="no-referrer"
                className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-[#050506]/80 px-4 py-2.5 font-sans text-xs text-neutral-400 hover:text-white transition-all hover:bg-neutral-900"
                id="contact-github"
              >
                <Github size={14} /> <span>Github Specs</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="no-referrer"
                className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-[#050506]/80 px-4 py-2.5 font-sans text-xs text-neutral-400 hover:text-white transition-all hover:bg-neutral-900"
                id="contact-linkedin"
              >
                <Linkedin size={14} /> <span>LinkedIn Hub</span>
              </a>
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="no-referrer"
                className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-[#050506]/80 px-4 py-2.5 font-sans text-xs text-neutral-400 hover:text-white transition-all hover:bg-neutral-900"
                id="contact-leetcode"
              >
                <Code2 size={14} className="text-[#a855f7]" /> <span>LeetCode Profile</span>
              </a>
            </div>
          </div>

          {/* Right actual messaging terminal (7 spans) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.05] bg-[#070709]/60 backdrop-blur-sm p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name / Email row */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] tracking-wider text-neutral-500 uppercase">IDENTIFIER (NAME)</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`rounded-xl border ${
                        errors.name ? 'border-brand-accent' : 'border-white/[0.06]'
                      } bg-[#020203] px-4 py-3 font-sans text-xs text-white focus:border-brand-accent focus:outline-none`}
                      placeholder="Agent Name"
                    />
                    {errors.name && <span className="font-mono text-[9px] text-brand-accent mt-1">{errors.name}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] tracking-wider text-neutral-500 uppercase">MAIL protocol address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`rounded-xl border ${
                        errors.email ? 'border-brand-accent' : 'border-white/[0.06]'
                      } bg-[#020203] px-4 py-3 font-sans text-xs text-white focus:border-brand-accent focus:outline-none`}
                      placeholder="user@domain.com"
                    />
                    {errors.email && <span className="font-mono text-[9px] text-brand-accent mt-1">{errors.email}</span>}
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-wider text-neutral-500 uppercase">Subject Heading INDEX</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`rounded-xl border ${
                      errors.subject ? 'border-brand-accent' : 'border-white/[0.06]'
                    } bg-[#020203] px-4 py-3 font-sans text-xs text-white focus:border-brand-accent focus:outline-none`}
                    placeholder="E.g., Low latency dashboard builds"
                  />
                  {errors.subject && <span className="font-mono text-[9px] text-brand-accent mt-1">{errors.subject}</span>}
                </div>

                {/* Message payload */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-wider text-neutral-500 uppercase">CORE message stream (PAYLOAD)</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`rounded-xl border ${
                      errors.message ? 'border-brand-accent' : 'border-white/[0.06]'
                    } bg-[#020203] px-4 py-3 font-sans text-xs text-white focus:border-brand-accent focus:outline-none resize-none`}
                    placeholder="Enter message stream specifications..."
                  />
                  {errors.message && <span className="font-mono text-[9px] text-brand-accent mt-1">{errors.message}</span>}
                </div>

                {/* Submit trigger button */}
                <div className="flex items-center justify-between pt-2">
                  <div className="min-h-[20px]">
                    {showSuccess && (
                      <div className="flex items-center gap-2 font-mono text-[10px] text-emerald-400 uppercase">
                        <CheckCircle size={14} />
                        <span>Stream payload connected successfully!</span>
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 rounded-xl bg-brand-accent px-6 py-2.5 font-display text-xs font-bold text-white transition-all hover:bg-brand-accent/80 hover:shadow-[0_0_15px_rgba(244,63,94,0.3)] disabled:opacity-50"
                  >
                    <span>Emit Stream</span>
                    <Send size={12} className={isSubmitting ? 'animate-bounce' : ''} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
