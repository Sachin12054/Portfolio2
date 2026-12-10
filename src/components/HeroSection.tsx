import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  Send,
  Terminal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import NetworkBackground from '@/components/NetworkBackground';
import ResumeButton from '@/components/ResumeButton';
import { profile } from '@/data/profile';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050705] pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      {/* Background Subtle Grid & Ambient Green Lighting */}
      <div className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-65" />
      <div className="pointer-events-none absolute -left-24 top-16 h-[420px] w-[420px] animate-ambient-drift rounded-full bg-[#B4F72E]/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-[10%] h-96 w-96 animate-ambient-drift rounded-full bg-emerald-500/[0.06] blur-[140px]" />

      {/* Interactive Connected-Node Network Behind Typography */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <NetworkBackground />
      </div>

      {/* Readability Vignette Behind Main Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_72%_62%_at_32%_50%,rgba(5,7,5,0.88)_0%,rgba(5,7,5,0.38)_70%,transparent_100%)]"
      />

      <div className="container relative z-20 mx-auto px-4 sm:px-6">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Dominant Personal Brand Identity */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 flex flex-wrap items-center gap-3"
            >
              <span className="section-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B4F72E]" />
                {profile.identity}
              </span>
              <span className="font-mono text-xs text-zinc-400">
                {profile.availability}
              </span>
            </motion.div>

            {/* Expressive Multi-Line Name Typography */}
            <h1
              aria-label={profile.upperName}
              className="font-display text-[2.95rem] font-bold uppercase leading-[0.9] tracking-[-0.04em] sm:text-[4.4rem] md:text-[5.4rem] lg:text-[5.7rem] xl:text-[6.7rem]"
            >
              <span className="block overflow-hidden py-1" aria-hidden="true">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block text-zinc-50"
                >
                  {profile.heroLine1}
                </motion.span>
              </span>

              <span className="block overflow-hidden py-1" aria-hidden="true">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex flex-wrap items-baseline gap-x-4 sm:gap-x-6"
                >
                  <span className="italic text-[#B4F72E] drop-shadow-[0_0_28px_rgba(180,247,46,0.22)]">
                    {profile.heroLine2Italic}
                  </span>
                  <span className="text-outline-lime transition-colors duration-300 hover:text-[#B4F72E]">
                    {profile.heroLine2Outline}
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-6 font-display text-lg font-medium text-zinc-100 sm:text-2xl"
            >
              {profile.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46 }}
              className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Action Buttons: Explore Projects, Download Resume, Contact Me */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button
                asChild
                size="lg"
                className="group rounded-xl bg-[#B4F72E] px-7 font-semibold text-[#050705] shadow-glow-lime transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c6ff4d]"
              >
                <a href="#projects">
                  Explore Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </Button>

              <ResumeButton
                variant="outline"
                size="lg"
                label="Download Resume"
                className="rounded-xl border-white/15 bg-[#0A0E0A]/90 px-6 text-zinc-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B4F72E]/50 hover:bg-[#0D130D] hover:text-[#B4F72E]"
              />

              <Button
                asChild
                variant="ghost"
                size="lg"
                className="rounded-xl border border-white/10 px-5 text-zinc-300 transition-all duration-200 hover:border-[#B4F72E]/40 hover:bg-white/5 hover:text-white"
              >
                <a href="#contact">
                  <Send className="h-4 w-4 text-[#B4F72E]" />
                  Contact Me
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.66 }}
              className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6"
            >
              <a
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A0E0A]/80 px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#B4F72E]/45 hover:text-[#B4F72E]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A0E0A]/80 px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#B4F72E]/45 hover:text-[#B4F72E]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A0E0A]/80 px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#B4F72E]/45 hover:text-[#B4F72E]"
              >
                <Mail className="h-3.5 w-3.5" />
                {profile.contact.email}
              </a>
            </motion.div>
          </div>

          {/* Technical Status Panel: Exact 4 Focus Areas */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            aria-label="Technical focus areas"
            className="lg:col-span-4"
          >
            <div className="grid-card p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#B4F72E]">
                  <Terminal className="h-3.5 w-3.5" />
                  TECHNICAL_FOCUS
                </span>
                <span className="font-mono text-[10px] text-zinc-500">
                  {profile.monogram}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {profile.focusAreas.map((area) => (
                  <div
                    key={area.code}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050705]/95 px-3.5 py-2.5 transition-colors hover:border-[#B4F72E]/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B4F72E]" />
                      <span className="font-mono text-xs font-medium tracking-wide text-zinc-100">
                        {area.label}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {area.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>

        <div className="mt-12 flex justify-center lg:mt-16">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-500 transition-colors hover:text-[#B4F72E]"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
