import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronUp,
  Layers,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import { experiences } from '@/data/experience';

const ExperienceSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    experiences[0]?.id ?? null
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative border-t border-white/10 bg-[#080B08] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="04 // Professional Experience"
          title="Industry"
          highlight="Internship"
          outlined="Timeline"
          subtitle="Applied Python backend engineering, authentication, and relational telemetry pipelines."
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl">
          {/* Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[2px] rounded-full bg-white/10 sm:left-6"
          />
          {/* Scroll-driven Lime Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-4 left-4 top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#B4F72E] via-lime-400 to-emerald-400 sm:left-6"
          />

          <div className="space-y-8">
            {experiences.map((exp) => {
              const isExpanded = expandedId === exp.id;
              return (
                <Reveal key={exp.id} className="relative pl-12 sm:pl-16">
                  <div
                    aria-hidden="true"
                    className="absolute left-[9px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#B4F72E] bg-[#050705] shadow-glow-lime sm:left-[17px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#B4F72E]" />
                  </div>

                  <TiltCard maxTilt={3.5}>
                    <article className="grid-card overflow-hidden p-6 sm:p-8">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B4F72E]/35 bg-[#B4F72E]/10 px-3 py-1 font-mono text-xs font-medium text-[#B4F72E]">
                              <Briefcase className="h-3.5 w-3.5" />
                              {exp.role}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200">
                              <Layers className="h-3.5 w-3.5 text-[#B4F72E]" />
                              {exp.productName}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-bold text-zinc-50 sm:text-2xl">
                            {exp.company}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                            {exp.summary}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-1.5 font-mono text-xs text-zinc-400 sm:text-right">
                          <span className="inline-flex items-center gap-1.5 sm:justify-end">
                            <Calendar className="h-3.5 w-3.5 text-[#B4F72E]" />
                            {exp.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5 sm:justify-end">
                            <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="font-mono text-xs text-zinc-400">
                          Engineering Responsibilities &amp; AirSensAI Scope
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : exp.id)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#050705] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
                        >
                          {isExpanded ? 'Hide Details' : 'Expand Details'}
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 space-y-2.5">
                              {exp.responsibilities.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                                >
                                  <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[#B4F72E]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            {exp.note && (
                              <p className="mt-4 rounded-xl border border-white/10 bg-[#050705]/90 px-3.5 py-2.5 font-mono text-xs text-zinc-400">
                                {exp.note}
                              </p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
