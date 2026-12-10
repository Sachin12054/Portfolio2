import React from 'react';
import { ArrowUpRight, Compass, Github } from 'lucide-react';
import {
  Reveal,
  SectionHeading,
  StaggerCard,
  StaggerGrid,
} from '@/components/motion/MotionPrimitives';
import { currentWorkItems } from '@/data/currentWork';
import { profile } from '@/data/profile';
import { ProjectStatus } from '@/types/project';

const STATUS_BADGE: Record<ProjectStatus, string> = {
  Completed: 'border-[#B4F72E]/30 bg-[#B4F72E]/10 text-[#B4F72E]',
};

const CurrentWorkSection = () => {
  return (
    <section
      id="current-work"
      className="relative border-t border-white/10 bg-[#050705] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Highlights"
            title="Completed"
            highlight="Engineering Systems"
            subtitle="Overview of flagship systems across AI, LLM orchestration, bioinformatics, and full-stack software."
          />

          <Reveal className="mb-12">
            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0A0E0A] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
            >
              <Github className="h-4 w-4" />
              View Activity on GitHub
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          </Reveal>
        </div>

        <StaggerGrid className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {currentWorkItems.map((item) => (
            <StaggerCard key={item.id}>
              <article className="grid-card-hover flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      <Compass className="h-3.5 w-3.5 text-[#B4F72E]" />
                      {item.domain}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${STATUS_BADGE[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.focusPoints.map((point) => (
                      <span key={point} className="tech-pill">
                        {point}
                      </span>
                    ))}
                  </div>

                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#B4F72E] hover:underline"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Inspect Repository
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default CurrentWorkSection;
