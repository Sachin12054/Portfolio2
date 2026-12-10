import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Github,
  Lock,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import ProjectDetailDialog from '@/components/ProjectDetailDialog';
import { FeaturedProjectVisual } from '@/components/projects/FeaturedProjectVisual';
import { CATEGORY_LABELS } from '@/constants/categories';
import { projects } from '@/data/projects';
import { projectAccentStyles } from '@/styles/projectColors';
import { Project } from '@/types/project';

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = useMemo(
    () =>
      projects
        .filter((project) => project.featured)
        .sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99)),
    []
  );

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#050705] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 // Featured Projects"
          title="Flagship"
          highlight="AI & Systems"
          outlined="Builds"
          subtitle="Four flagship systems spanning genomic ML interpretation, bandit-driven LLM orchestration, AI personal finance, and multimodal speech analysis."
        />

        <div className="space-y-8">
          {featuredProjects.map((project, index) => {
            const accent = projectAccentStyles[project.accent];
            const isEven = index % 2 === 1;

            return (
              <Reveal key={project.id} delay={0.04}>
                <TiltCard maxTilt={2.5}>
                  <article
                    className={`grid-card relative overflow-hidden p-6 transition-colors sm:p-8 ${accent.border}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow} opacity-65`}
                    />

                    <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
                      <div
                        className={`lg:col-span-7 ${
                          isEven ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-zinc-500">
                            0{index + 1}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
                          >
                            {CATEGORY_LABELS[project.category]}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#B4F72E]/30 bg-[#B4F72E]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#B4F72E]">
                            <CheckCircle2 className="h-3 w-3" />
                            {project.status}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-[1.75rem]">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className={`mt-1 text-sm font-medium ${accent.text}`}>
                            {project.subtitle}
                          </p>
                        )}

                        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                          {project.description}
                        </p>

                        {(project.problem || project.howItWorks) && (
                          <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            {project.problem && (
                              <div className="rounded-xl border border-white/10 bg-[#050705]/85 p-3.5">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                                  Problem
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                                  {project.problem}
                                </p>
                              </div>
                            )}
                            {project.howItWorks && (
                              <div className="rounded-xl border border-white/10 bg-[#050705]/85 p-3.5">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                                  How It Works
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                                  {project.howItWorks}
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        <ul className="mt-4 space-y-1.5">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                            >
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        {(project.disclaimer || project.repoNote) && (
                          <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-[11px] leading-relaxed text-amber-200/90">
                            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                            <span>{project.disclaimer ?? project.repoNote}</span>
                          </p>
                        )}

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span key={tech} className="tech-pill">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#050705] px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors hover:border-[#B4F72E] hover:text-[#B4F72E]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              GitHub Repository
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#050705] px-3.5 py-2 font-mono text-[11px] text-zinc-400">
                              <Lock className="h-3.5 w-3.5" />
                              Repository visibility pending
                            </span>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#B4F72E]/35 bg-[#B4F72E]/10 px-3.5 py-2 text-xs font-medium text-[#B4F72E] hover:bg-[#B4F72E]/20"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live Demo
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition-colors hover:text-[#B4F72E]"
                          >
                            Architecture &amp; Details
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div
                        className={`lg:col-span-5 ${
                          isEven ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <FeaturedProjectVisual kind={project.visualKind} />
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectDetailDialog
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
        onSelectProject={setSelectedProject}
      />
    </section>
  );
};

export default ProjectsSection;
