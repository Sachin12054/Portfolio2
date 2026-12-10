import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Github,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import ProjectDetailDialog from '@/components/ProjectDetailDialog';
import { CATEGORY_LABELS, PROJECT_CATEGORIES } from '@/constants/categories';
import { projects } from '@/data/projects';
import { projectAccentStyles } from '@/styles/projectColors';
import { Project, ProjectCategory } from '@/types/project';
import { cn } from '@/lib/utils';

const TECH_FILTER_OPTIONS = [
  'All Tech',
  'Python',
  'React',
  'React Native',
  'FastAPI',
  'Flask',
  'PyTorch',
  'TypeScript',
  'JavaScript',
] as const;

const OtherProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [selectedTech, setSelectedTech] = useState<string>('All Tech');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const secondaryProjects = useMemo(
    () => projects.filter((project) => !project.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    return secondaryProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'all' || project.category === selectedCategory;
      if (!matchesCategory) return false;

      if (selectedTech === 'All Tech') return true;
      const needle = selectedTech.toLowerCase();
      return project.technologies.some((t) =>
        t.toLowerCase().includes(needle)
      );
    });
  }, [secondaryProjects, selectedCategory, selectedTech]);

  const isFiltered = selectedCategory !== 'all' || selectedTech !== 'All Tech';
  const visibleProjects =
    showAll || isFiltered ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <section
      id="other-projects"
      className="relative border-t border-white/10 bg-[#080B08] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Additional Engineering Work"
          title="Project"
          highlight="Catalog"
          subtitle="Filter by category or technology stack across mobile apps, ML prototypes, security pipelines, and full-stack builds."
        />

        {/* Category & Technology Filters */}
        <Reveal className="mb-8 space-y-3">
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const count =
                category.id === 'all'
                  ? secondaryProjects.length
                  : secondaryProjects.filter((p) => p.category === category.id)
                      .length;

              if (count === 0 && category.id !== 'all') return null;
              const isSelected = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                    isSelected
                      ? 'border-[#B4F72E]/50 bg-[#B4F72E]/15 text-[#B4F72E]'
                      : 'border-white/10 bg-[#050705] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                  )}
                >
                  <span>{category.label}</span>
                  <span className="font-mono text-[10px] opacity-75">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Tech:
            </span>
            {TECH_FILTER_OPTIONS.map((tech) => {
              const active = selectedTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  className={cn(
                    'rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors',
                    active
                      ? 'border-[#B4F72E] bg-[#B4F72E] font-semibold text-[#050705]'
                      : 'border-white/10 bg-[#050705]/90 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                  )}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <div className="grid-card p-8 text-center">
            <p className="text-sm text-zinc-300">
              No projects match that category and technology combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedTech('All Tech');
              }}
              className="mt-3 rounded-lg border border-[#B4F72E]/35 bg-[#B4F72E]/10 px-4 py-1.5 font-mono text-xs text-[#B4F72E]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => {
                const accent = projectAccentStyles[project.accent];
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                  >
                    <TiltCard maxTilt={5} className="h-full">
                      <article
                        className={`grid-card-hover flex h-full flex-col justify-between p-5 ${accent.border}`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${accent.badge}`}
                            >
                              {CATEGORY_LABELS[project.category]}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#B4F72E]/25 bg-[#B4F72E]/10 px-2 py-0.5 font-mono text-[10px] text-[#B4F72E]">
                              <CheckCircle2 className="h-2.5 w-2.5" />
                              {project.status}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-lg font-semibold text-zinc-100">
                            {project.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                            {project.description}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-white/10 pt-4">
                          <div className="mb-3 flex flex-wrap gap-1.5">
                            {project.technologies.slice(0, 4).map((tech) => (
                              <span key={tech} className="tech-pill">
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B4F72E] transition-colors hover:underline"
                              >
                                <Github className="h-3.5 w-3.5" />
                                GitHub
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition-colors hover:text-[#B4F72E]"
                            >
                              Details
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {!isFiltered && filteredProjects.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#050705] px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
            >
              {showAll
                ? 'Collapse Project Grid'
                : `Show All Selected Projects (${filteredProjects.length})`}
              {showAll ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        )}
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

export default OtherProjectsSection;
