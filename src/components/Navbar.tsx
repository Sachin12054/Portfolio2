import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Menu, Send, X } from 'lucide-react';
import CommandPalette from '@/components/CommandPalette';
import ResumeButton from '@/components/ResumeButton';
import { navItems, profile } from '@/data/profile';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = navItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            'container mx-auto flex items-center justify-between gap-3 rounded-2xl transition-all duration-300',
            isScrolled
              ? 'border border-white/10 bg-[#050705]/90 px-4 py-2.5 shadow-card-dark backdrop-blur-xl'
              : 'border border-white/5 bg-[#050705]/45 px-4 py-2.5 backdrop-blur-md'
          )}
        >
          {/* KSJG Monogram + Identity */}
          <a
            href="#home"
            onClick={() => handleLinkClick('home')}
            aria-label="Kishore Sachin J G — Back to top"
            className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F72E]"
          >
            <div className="flex h-9 shrink-0 items-center justify-center rounded-xl border border-[#B4F72E]/40 bg-[#0A0E0A] px-2.5 transition-colors group-hover:border-[#B4F72E]">
              <span className="font-mono text-xs font-bold tracking-tight text-[#B4F72E]">
                {profile.monogram}
              </span>
            </div>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-[#B4F72E] sm:inline-block">
              {profile.upperName}
            </span>
          </a>

          {/* Desktop Anchor Navigation */}
          <div className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-[#0A0E0A]/80 p-1 backdrop-blur-md lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={cn(
                    'relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F72E]',
                    isActive
                      ? 'font-semibold text-[#050705]'
                      : 'text-zinc-400 hover:text-zinc-100'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floatingNavActive"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#B4F72E]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Shortcuts: Command Palette, Resume, Contact, Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command palette (Ctrl+K)"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A0E0A] px-2.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ctrl+K</span>
            </button>

            <ResumeButton
              variant="outline"
              size="sm"
              label="Resume"
              className="hidden rounded-xl border-[#B4F72E]/35 bg-[#B4F72E]/10 px-3 font-mono text-xs font-semibold text-[#B4F72E] transition-all hover:border-[#B4F72E] hover:bg-[#B4F72E] hover:text-[#050705] sm:inline-flex"
            />

            <a
              href="#contact"
              onClick={() => handleLinkClick('contact')}
              className="hidden items-center gap-1.5 rounded-xl bg-[#B4F72E] px-3 py-2 text-xs font-semibold text-[#050705] transition-colors hover:bg-[#c6ff4d] xl:inline-flex"
            >
              <Send className="h-3.5 w-3.5" />
              Contact
            </a>

            <button
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A0E0A]/90 text-zinc-200 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E] lg:hidden"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="container mx-auto mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#050705]/95 p-3 shadow-card-dark backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => handleLinkClick(item.id)}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'border border-[#B4F72E]/35 bg-[#B4F72E]/10 text-[#B4F72E]'
                          : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B4F72E]" />
                      )}
                    </a>
                  );
                })}

                <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3 sm:hidden">
                  <ResumeButton
                    variant="outline"
                    size="sm"
                    label="Resume & Preview"
                    className="w-full rounded-xl border-[#B4F72E]/35 bg-[#B4F72E]/10 font-mono text-xs font-semibold text-[#B4F72E] hover:bg-[#B4F72E] hover:text-[#050705]"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
};

export default Navbar;
