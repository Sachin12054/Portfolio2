import React from 'react';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import { CATEGORY_LABELS } from '@/constants/categories';
import { projectAccentStyles } from '@/styles/projectColors';
import { Project } from '@/types/project';

interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
}

const ProjectCard = ({ project, onSelect }: ProjectCardProps) => {
  const accent = projectAccentStyles[project.accent];

  return (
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
          <span className="font-mono text-[11px] text-[#B4F72E]">
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 text-base font-semibold text-zinc-100">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>
      </div>

      <div className="mt-4 border-t border-white/10 pt-3">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B4F72E] hover:underline"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
              <Lock className="h-3 w-3" />
              Repo pending
            </span>
          )}

          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-xs font-medium text-zinc-300 hover:text-[#B4F72E]"
            >
              Details
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
