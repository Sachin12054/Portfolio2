import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navItems, profile } from '@/data/profile';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#050705] py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-9 shrink-0 items-center justify-center rounded-xl border border-[#B4F72E]/35 bg-[#0A0E0A] px-2.5">
              <span className="font-mono text-xs font-bold text-[#B4F72E]">
                {profile.monogram}
              </span>
            </div>
            <div>
              <span className="font-display text-base font-bold tracking-tight text-zinc-100">
                {profile.upperName}
              </span>
              <p className="mt-1 max-w-md text-xs text-zinc-400">
                {profile.tagline} {profile.identity} based in {profile.contact.location}.
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-zinc-400"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-[#B4F72E]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A0E0A] text-zinc-400 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A0E0A] text-zinc-400 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A0E0A] text-zinc-400 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A0E0A] px-3 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${profile.contact.email}`}
            className="font-mono text-[11px] text-zinc-400 hover:text-[#B4F72E]"
          >
            {profile.contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
