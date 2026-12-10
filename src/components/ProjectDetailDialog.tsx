import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Lock,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CATEGORY_LABELS } from '@/constants/categories';
import { projects } from '@/data/projects';
import { projectAccentStyles } from '@/styles/projectColors';
import { Project } from '@/types/project';

interface ProjectDetailDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject?: (project: Project) => void;
}

const ProjectDetailDialog = ({
  project,
  open,
  onOpenChange,
  onSelectProject,
}: ProjectDetailDialogProps) => {
  if (!project) return null;

  const accent = projectAccentStyles[project.accent];
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0
      ? projects[currentIndex - 1]
      : projects[projects.length - 1];
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : projects[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-white/15 bg-[#0A0E0A] text-zinc-100 sm:max-w-3xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2 pr-6">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
            >
              {CATEGORY_LABELS[project.category]}
            </span>
            <span className="rounded-full border border-[#B4F72E]/35 bg-[#B4F72E]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#B4F72E]">
              {project.status}
            </span>
            <span className="font-mono text-xs text-zinc-500">
              {project.year}
            </span>
          </div>

          <DialogTitle className="mt-2 font-display text-xl font-bold text-zinc-50 sm:text-2xl">
            {project.title}
          </DialogTitle>
          {project.subtitle && (
            <p className={`text-sm font-medium ${accent.text}`}>
              {project.subtitle}
            </p>
          )}
          <DialogDescription className="pt-2 text-sm leading-relaxed text-zinc-300">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {(project.problem || project.solution) && (
            <div className="grid gap-3 sm:grid-cols-2">
              {project.problem && (
                <div className="rounded-xl border border-white/10 bg-[#050705] p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Problem Statement
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {project.problem}
                  </p>
                </div>
              )}
              {project.solution && (
                <div className="rounded-xl border border-white/10 bg-[#050705] p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#B4F72E]">
                    Solution
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {project.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {(project.architectureSummary || project.howItWorks) && (
            <div className="rounded-xl border border-white/10 bg-[#050705] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Architecture &amp; Execution Flow
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                {project.architectureSummary ?? project.howItWorks}
              </p>
            </div>
          )}

          {project.developmentProcess && project.developmentProcess.length > 0 && (
            <div className="rounded-xl border border-white/10 bg-[#050705] p-4">
              <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Development Process
              </h4>
              <ol className="space-y-2">
                {project.developmentProcess.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#B4F72E]">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {project.metrics && project.metrics.length > 0 && (
            <div>
              <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Results &amp; Verification Metrics
              </h4>
              <div className="grid gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-[#050705] p-3"
                  >
                    <p className="font-mono text-[11px] text-zinc-400">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-base font-bold text-zinc-100">
                      {metric.value}
                    </p>
                    {metric.context && (
                      <p className="mt-0.5 text-[11px] text-zinc-500">
                        {metric.context}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.highlights.length > 0 && (
            <div>
              <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Key Features &amp; Engineering Highlights
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B4F72E]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.disclaimer || project.repoNote) && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/5 p-3.5 text-xs leading-relaxed text-amber-200/90">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{project.disclaimer ?? project.repoNote}</span>
            </div>
          )}

          {/* Links + Previous / Next Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.githubUrl ? (
                <Button
                  asChild
                  className="bg-[#B4F72E] font-semibold text-[#050705] hover:bg-[#c6ff4d]"
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" />
                    Open Repository
                  </a>
                </Button>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#050705] px-3 py-2 font-mono text-xs text-zinc-400">
                  <Lock className="h-3.5 w-3.5" />
                  Repository link pending
                </span>
              )}

              {project.liveUrl && (
                <Button
                  asChild
                  variant="outline"
                  className="border-white/15 bg-white/5 text-zinc-100 hover:bg-white/10"
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>

            {onSelectProject && (
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectProject(prevProject)}
                  aria-label={`Previous project: ${prevProject.title}`}
                  className="border-white/15 bg-[#050705] text-zinc-200 hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectProject(nextProject)}
                  aria-label={`Next project: ${nextProject.title}`}
                  className="border-white/15 bg-[#050705] text-zinc-200 hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailDialog;
