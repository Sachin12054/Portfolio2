import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const Reveal = ({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
}: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y: yOffset }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.14 }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerGrid = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.08 }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.06,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerCard = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 18 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SectionHeading = ({
  eyebrow,
  title,
  highlight,
  outlined,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  outlined?: string;
  subtitle?: string;
}) => (
  <Reveal className="mb-12 max-w-3xl">
    <div className="mb-3 flex flex-wrap items-center gap-3">
      <span className="section-eyebrow">{eyebrow}</span>
      <span className="hidden font-mono text-[10px] tracking-widest text-zinc-600 sm:inline">
        // KISHORE SACHIN J G
      </span>
    </div>
    <h2 className="section-heading mt-2">
      {title}{' '}
      {highlight && (
        <span className="italic text-[#B4F72E]">{highlight}</span>
      )}{' '}
      {outlined && (
        <span className="text-outline-lime">{outlined}</span>
      )}
    </h2>
    {subtitle && (
      <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
        {subtitle}
      </p>
    )}
  </Reveal>
);

export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#B4F72E] via-lime-300 to-emerald-400"
      style={{ scaleX }}
    />
  );
};

export const BackToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0A0E0A]/90 text-zinc-200 shadow-lg backdrop-blur-md transition-colors hover:border-[#B4F72E]/60 hover:text-[#B4F72E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F72E]"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
