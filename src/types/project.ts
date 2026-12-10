export type ProjectAccent = 'sky' | 'violet' | 'cyan' | 'emerald' | 'amber';

export type ProjectCategory =
  | 'ai-ml'
  | 'llm-genai'
  | 'backend'
  | 'fullstack'
  | 'mobile'
  | 'cybersecurity'
  | 'other';

export type ProjectStatus = 'Completed';

export type FeaturedVisualKind =
  | 'finze-fintech'
  | 'llm-orchestration'
  | 'dj-audio'
  | 'agentic-grid'
  | 'gene-copilot'
  | 'interviewsense-audio';

export interface ProjectMetric {
  label: string;
  value: string;
  context?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  subtitle?: string;
  description: string;
  problem?: string;
  solution?: string;
  howItWorks?: string;
  architectureSummary?: string;
  developmentProcess?: string[];
  category: ProjectCategory;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  priority?: number;
  visualKind?: FeaturedVisualKind;
  status: ProjectStatus;
  year: string;
  accent: ProjectAccent;
  metrics?: ProjectMetric[];
  disclaimer?: string;
  repoNote?: string;
}

export interface CategoryDefinition {
  id: 'all' | ProjectCategory;
  label: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  productName: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  note?: string;
}

export interface EcosystemTechNode {
  id: string;
  name: string;
  clusterId: 'ai-ml' | 'backend' | 'databases-cloud' | 'frontend-dev';
  description: string;
  relatedIds: string[];
  x: number;
  y: number;
}

export interface EcosystemCluster {
  id: 'ai-ml' | 'backend' | 'databases-cloud' | 'frontend-dev';
  title: string;
  subtitle: string;
  technologies: string[];
}
