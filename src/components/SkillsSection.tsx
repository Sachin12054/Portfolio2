import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FolderGit2,
  GitBranch,
  LayoutGrid,
  Network,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import ProjectDetailDialog from '@/components/ProjectDetailDialog';
import { projects } from '@/data/projects';
import { ecosystemClusters, ecosystemNodes } from '@/data/skills';
import { EcosystemTechNode, Project } from '@/types/project';
import { cn } from '@/lib/utils';

const TECH_MATCH_ALIASES: Record<string, string[]> = {
  llms: ['llm', 'linucb', 'thompson', 'bge-m3', 'ollama', 'langgraph', 'agent', 'ai assistant'],
  rag: ['rag'],
  'rest apis': ['rest api', 'rest apis', 'fastapi', 'flask'],
  'django rest framework': ['django', 'drf'],
  firebase: ['firebase', 'firestore'],
  'react native': ['react native', 'expo'],
};

function findProjectsForTech(techName: string): Project[] {
  const key = techName.toLowerCase();
  const aliases = TECH_MATCH_ALIASES[key] ?? [key];

  return projects.filter((project) => {
    const stackText = project.technologies.join(' ').toLowerCase();
    return aliases.some((alias) => stackText.includes(alias));
  });
}

const SkillsSection = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('python');
  const [viewMode, setViewMode] = useState<'constellation' | 'list'>('constellation');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const selectedNode: EcosystemTechNode =
    ecosystemNodes.find((n) => n.id === selectedNodeId) ?? ecosystemNodes[0];

  const relatedNodes = useMemo(
    () =>
      selectedNode.relatedIds
        .map((id) => ecosystemNodes.find((n) => n.id === id))
        .filter((n): n is EcosystemTechNode => Boolean(n)),
    [selectedNode]
  );

  const matchingProjects = useMemo(
    () => findProjectsForTech(selectedNode.name),
    [selectedNode]
  );

  const selectedCluster = ecosystemClusters.find(
    (c) => c.id === selectedNode.clusterId
  );

  // Deduplicated undirected edges for SVG rendering
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: [EcosystemTechNode, EcosystemTechNode][] = [];
    for (const node of ecosystemNodes) {
      for (const relId of node.relatedIds) {
        const target = ecosystemNodes.find((n) => n.id === relId);
        if (!target) continue;
        const pairKey = [node.id, target.id].sort().join('--');
        if (!seen.has(pairKey)) {
          seen.add(pairKey);
          list.push([node, target]);
        }
      }
    }
    return list;
  }, []);

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 bg-[#050705] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Interactive Technical Ecosystem"
            title="Technology"
            highlight="Constellation"
            subtitle="Select any technology node to inspect its engineering role, connected tools, and portfolio systems built with it."
          />

          <Reveal className="mb-12 flex items-center gap-2 self-start rounded-xl border border-white/10 bg-[#0A0E0A] p-1">
            <button
              type="button"
              onClick={() => setViewMode('constellation')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors',
                viewMode === 'constellation'
                  ? 'bg-[#B4F72E] font-semibold text-[#050705]'
                  : 'text-zinc-400 hover:text-zinc-200'
              )}
            >
              <Network className="h-3.5 w-3.5" />
              Constellation
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors',
                viewMode === 'list'
                  ? 'bg-[#B4F72E] font-semibold text-[#050705]'
                  : 'text-zinc-400 hover:text-zinc-200'
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Categorized List
            </button>
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Constellation Graph (Desktop) / Categorized Grid (Mobile & List Mode) */}
          <div className="lg:col-span-7">
            {viewMode === 'constellation' && (
              <Reveal className="hidden md:block">
                <div className="grid-card relative h-[490px] overflow-hidden p-4">
                  <div className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-45" />

                  {/* Quadrant Labels */}
                  <span className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    AI &amp; ML
                  </span>
                  <span className="pointer-events-none absolute right-4 top-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Backend Engineering
                  </span>
                  <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Databases &amp; Cloud
                  </span>
                  <span className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Frontend &amp; Dev
                  </span>

                  {/* Crosshair Divider */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-6 left-1/2 w-px bg-white/5"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-1/2 h-px bg-white/5"
                  />

                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    {edges.map(([a, b]) => {
                      const isActive =
                        a.id === selectedNodeId || b.id === selectedNodeId;
                      return (
                        <line
                          key={`${a.id}-${b.id}`}
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={isActive ? '#B4F72E' : '#27272A'}
                          strokeWidth={isActive ? '0.45' : '0.22'}
                          strokeOpacity={isActive ? 0.85 : 0.55}
                          strokeDasharray={isActive ? '1.5 1' : undefined}
                        />
                      );
                    })}
                  </svg>

                  {ecosystemNodes.map((node) => {
                    const isSelected = node.id === selectedNodeId;
                    const isRelated = selectedNode.relatedIds.includes(node.id);
                    return (
                      <motion.button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.96 }}
                        style={{
                          left: `${node.x}%`,
                          top: `${node.y}%`,
                        }}
                        className={cn(
                          'absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all duration-200',
                          isSelected
                            ? 'z-20 border-[#B4F72E] bg-[#B4F72E] font-bold text-[#050705] shadow-glow-lime'
                            : isRelated
                              ? 'z-10 border-[#B4F72E]/55 bg-[#0D130D] font-medium text-[#B4F72E]'
                              : 'border-white/10 bg-[#0A0E0A]/90 text-zinc-300 hover:border-white/30 hover:text-white'
                        )}
                      >
                        {node.name}
                      </motion.button>
                    );
                  })}
                </div>
              </Reveal>
            )}

            {/* Mobile Fallback & Categorized List Mode */}
            <div
              className={cn(
                'grid gap-4 sm:grid-cols-2',
                viewMode === 'constellation' ? 'md:hidden' : ''
              )}
            >
              {ecosystemClusters.map((cluster) => (
                <article key={cluster.id} className="grid-card p-5">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#B4F72E]">
                    {cluster.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {cluster.subtitle}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cluster.technologies.map((techName) => {
                      const node = ecosystemNodes.find((n) => n.name === techName);
                      const isSelected = node?.id === selectedNodeId;
                      return (
                        <button
                          key={techName}
                          type="button"
                          onClick={() => node && setSelectedNodeId(node.id)}
                          className={cn(
                            'rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors',
                            isSelected
                              ? 'border-[#B4F72E] bg-[#B4F72E] font-semibold text-[#050705]'
                              : 'border-white/10 bg-[#050705] text-zinc-300 hover:border-[#B4F72E]/45 hover:text-[#B4F72E]'
                          )}
                        >
                          {techName}
                        </button>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Selected Node Inspector */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <aside
              aria-label="Selected technology details"
              className="grid-card flex h-full flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#B4F72E]">
                    {selectedCluster?.title}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    NODE_INSPECTOR
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-zinc-50">
                  {selectedNode.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {selectedNode.description}
                </p>

                {/* Related Technologies */}
                <div className="mt-6">
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    <GitBranch className="h-3.5 w-3.5 text-[#B4F72E]" />
                    Connected Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {relatedNodes.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => setSelectedNodeId(rel.id)}
                        className="rounded-lg border border-[#B4F72E]/30 bg-[#B4F72E]/10 px-2.5 py-1 font-mono text-xs text-[#B4F72E] transition-colors hover:bg-[#B4F72E] hover:text-[#050705]"
                      >
                        {rel.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Projects Using This Technology */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    <FolderGit2 className="h-3.5 w-3.5 text-[#B4F72E]" />
                    Relevant Projects ({matchingProjects.length})
                  </p>

                  {matchingProjects.length === 0 ? (
                    <p className="rounded-xl border border-white/10 bg-[#050705]/90 p-3 text-xs text-zinc-400">
                      Applied across internship workflows, infrastructure tooling, and foundational engineering builds.
                    </p>
                  ) : (
                    <div className="max-h-[190px] space-y-2 overflow-y-auto pr-1">
                      {matchingProjects.map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#050705]/90 px-3.5 py-2.5 text-left transition-colors hover:border-[#B4F72E]/45"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-zinc-100">
                              {project.title}
                            </p>
                            <p className="truncate font-mono text-[10px] text-zinc-500">
                              {project.technologies.slice(0, 4).join(' • ')}
                            </p>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#B4F72E]" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] text-zinc-500">
                Click any connected node to traverse the stack.
              </div>
            </aside>
          </Reveal>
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

export default SkillsSection;
