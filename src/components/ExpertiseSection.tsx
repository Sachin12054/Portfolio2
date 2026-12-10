import React from 'react';
import {
  BrainCircuit,
  Cpu,
  Database,
  Layers,
  Server,
  ShieldCheck,
} from 'lucide-react';
import {
  SectionHeading,
  StaggerCard,
  StaggerGrid,
} from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';

const EXPERTISE_PILLARS = [
  {
    code: '01',
    title: 'Adaptive LLM & RAG Engineering',
    description:
      'Designing contextual bandit routers (LinUCB, Thompson Sampling), BGE-M3 embedding pipelines, retrieval-augmented workflows, and multimodal speech analysis.',
    tags: ['LinUCB', 'BGE-M3', 'RAG', 'Faster-Whisper', 'Ollama'],
    icon: Cpu,
    span: 'lg:col-span-7',
  },
  {
    code: '02',
    title: 'Python Backend Architecture',
    description:
      'Building RESTful APIs in Django REST Framework, FastAPI, and Flask with JWT authentication, role-based permissions, and atomic database transactions.',
    tags: ['Django DRF', 'FastAPI', 'Flask', 'JWT', 'PostgreSQL'],
    icon: Server,
    span: 'lg:col-span-5',
  },
  {
    code: '03',
    title: 'Applied Machine Learning & Explainability',
    description:
      'End-to-end data pipelines across tabular ensembles, time-series intrusion modeling, bioinformatics variant scoring, and SHAP interpretability.',
    tags: ['PyTorch', 'Scikit-learn', 'XGBoost', 'SHAP', 'SARIMA'],
    icon: BrainCircuit,
    span: 'lg:col-span-5',
  },
  {
    code: '04',
    title: 'Full-Stack & Cross-Platform Delivery',
    description:
      'Translating complex backend and ML pipelines into responsive React web interfaces and Expo React Native mobile applications.',
    tags: ['React', 'TypeScript', 'React Native', 'Expo', 'Firebase'],
    icon: Layers,
    span: 'lg:col-span-7',
  },
  {
    code: '05',
    title: 'Data Integrity & Persistence',
    description:
      'Preventing duplicate concurrent writes with transactional database operations across PostgreSQL, AWS RDS, and Firestore.',
    tags: ['PostgreSQL', 'AWS RDS', 'Firestore', 'Transactions'],
    icon: Database,
    span: 'lg:col-span-6',
  },
  {
    code: '06',
    title: 'Evaluation & Test Discipline',
    description:
      'Eliminating data leakage in ML benchmarks and validating backend/frontend behavior with automated test suites.',
    tags: ['Leakage-Free Eval', 'ROC/PR-AUC', 'Automated Tests'],
    icon: ShieldCheck,
    span: 'lg:col-span-6',
  },
];

const ExpertiseSection = () => {
  return (
    <section
      id="expertise"
      className="relative border-t border-white/10 bg-[#080B08] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="02 // Technical Expertise"
          title="Core"
          highlight="Engineering"
          outlined="Pillars"
          subtitle="Structured capabilities across AI modeling, backend services, data persistence, and full-stack product execution."
        />

        <StaggerGrid className="grid gap-5 lg:grid-cols-12">
          {EXPERTISE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerCard key={pillar.code} className={pillar.span}>
                <TiltCard maxTilt={4} className="h-full">
                  <article className="grid-card-hover flex h-full flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B4F72E]/30 bg-[#B4F72E]/10 text-[#B4F72E]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs text-zinc-500">
                          [ {pillar.code} ]
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-zinc-50">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                      {pillar.tags.map((tag) => (
                        <span key={tag} className="tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </TiltCard>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default ExpertiseSection;
