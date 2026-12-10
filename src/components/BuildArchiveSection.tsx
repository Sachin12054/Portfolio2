import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Github,
  Search,
  Star,
  X,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import { CATEGORY_LABELS, PROJECT_CATEGORIES } from '@/constants/categories';
import { profile } from '@/data/profile';
import { buildArchiveRepositories } from '@/data/repositories';
import { ArchiveRepository, ProjectCategory } from '@/types/project';
import { cn } from '@/lib/utils';

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
}

const BuildArchiveSection = () => {
  const [repositories, setRepositories] = useState<ArchiveRepository[]>(
    buildArchiveRepositories
  );
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const verifyFromGitHub = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${profile.contact.githubUsername}/repos?per_page=100`,
          { signal: controller.signal }
        );
        if (!res.ok) return;

        const apiRepos = (await res.json()) as GitHubApiRepo[];
        if (!Array.isArray(apiRepos) || apiRepos.length === 0) return;

        const byLowerName = new Map<string, GitHubApiRepo>();
        for (const repo of apiRepos) {
          if (!repo.name || repo.name.toLowerCase().includes('chiven')) continue;
          byLowerName.set(repo.name.toLowerCase(), repo);
        }

        setRepositories((prev) =>
          prev
            .filter((item) => !item.name.toLowerCase().includes('chiven'))
            .map((item) => {
              const live = byLowerName.get(item.name.toLowerCase());
              if (!live) return item;
              return {
                ...item,
                name: live.name,
                githubUrl: live.html_url,
                language: live.language ?? item.language,
                description:
                  live.description && live.description.trim().length > 0
                    ? live.description
                    : item.description,
              };
            })
        );
      } catch {
        // Retain static verified inventory if offline or rate-limited
      }
    };

    verifyFromGitHub();
    return () => controller.abort();
  }, []);

  const filteredRepositories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return repositories.filter((repo) => {
      const matchesCategory =
        activeCategory === 'all' || repo.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        repo.name,
        repo.description,
        repo.language ?? '',
        CATEGORY_LABELS[repo.category],
        ...repo.technologies,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [repositories, activeCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: repositories.length };
    for (const repo of repositories) {
      counts[repo.category] = (counts[repo.category] ?? 0) + 1;
    }
    return counts;
  }, [repositories]);

  const isFiltering =
    activeCategory !== 'all' || searchQuery.trim().length > 0;
  const displayedRepositories =
    expanded || isFiltering
      ? filteredRepositories
      : filteredRepositories.slice(0, 9);

  return (
    <section
      id="github-archive"
      className="relative border-t border-white/10 bg-[#050705] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-35" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="GitHub Repository Explorer"
            title="THE BUILD"
            highlight="ARCHIVE"
            subtitle="Every repository represents an experiment, an idea, or a system built through code."
          />

          <Reveal className="mb-12 flex flex-wrap items-center gap-3">
            <span className="rounded-xl border border-white/10 bg-[#0A0E0A] px-3.5 py-2 font-mono text-xs text-zinc-300">
              Repositories:{' '}
              <strong className="text-[#B4F72E]">{repositories.length}</strong>
            </span>
            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#B4F72E]/35 bg-[#B4F72E]/10 px-4 py-2 text-xs font-semibold text-[#B4F72E] transition-colors hover:bg-[#B4F72E] hover:text-[#050705]"
            >
              <Github className="h-4 w-4" />
              github.com/{profile.contact.githubUsername}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>
        </div>

        <Reveal className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repository name, language, or stack..."
              aria-label="Search GitHub archive repositories"
              className="w-full rounded-xl border border-white/10 bg-[#0A0E0A] py-2.5 pl-10 pr-10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#B4F72E]/60 focus:outline-none focus:ring-1 focus:ring-[#B4F72E]/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear repository search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Repository categories"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const count = categoryCounts[category.id] ?? 0;
              if (count === 0 && category.id !== 'all') return null;
              const isSelected = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                    isSelected
                      ? 'border-[#B4F72E]/50 bg-[#B4F72E]/15 text-[#B4F72E]'
                      : 'border-white/10 bg-[#0A0E0A] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                  )}
                >
                  <span>{category.label}</span>
                  <span className="font-mono text-[10px] opacity-75">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {filteredRepositories.length === 0 ? (
          <div className="grid-card p-10 text-center">
            <FolderGit2 className="mx-auto h-8 w-8 text-zinc-500" />
            <p className="mt-3 text-base font-medium text-zinc-200">
              No repositories match “{searchQuery}”
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 rounded-lg border border-[#B4F72E]/35 bg-[#B4F72E]/10 px-4 py-2 text-xs font-medium text-[#B4F72E] hover:bg-[#B4F72E]/20"
            >
              Reset Archive Filters
            </button>
          </div>
        ) : (
          <>
            <motion.div
              layout
              className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {displayedRepositories.map((repo) => (
                  <motion.article
                    key={repo.name}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    whileHover={{ y: -3 }}
                    className="grid-card-hover flex h-full flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-xs text-[#B4F72E]">
                          <Github className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate font-semibold text-zinc-100">
                            {repo.name}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          {repo.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-200">
                              <Star className="h-2.5 w-2.5 text-[#B4F72E]" />
                              Featured
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#B4F72E]/25 bg-[#B4F72E]/10 px-2 py-0.5 font-mono text-[10px] text-[#B4F72E]">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                            {repo.status}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {repo.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <div className="mb-3 flex flex-wrap items-center gap-1.5">
                        {repo.language && (
                          <span className="rounded-md border border-[#B4F72E]/30 bg-[#B4F72E]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#B4F72E]">
                            {repo.language}
                          </span>
                        )}
                        {repo.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          {CATEGORY_LABELS[repo.category]}
                        </span>
                        <a
                          href={repo.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#050705] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#B4F72E] hover:text-[#B4F72E]"
                        >
                          Open Repository
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {!isFiltering && filteredRepositories.length > 9 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A0E0A] px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#B4F72E]/50 hover:text-[#B4F72E]"
                >
                  {expanded
                    ? 'Show Compact Archive'
                    : `Expand Full Archive (${filteredRepositories.length} Repositories)`}
                  {expanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default BuildArchiveSection;
