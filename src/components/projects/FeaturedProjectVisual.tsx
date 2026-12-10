import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Calendar,
  Cpu,
  Dna,
  FileText,
  Mic,
  Receipt,
  Repeat,
  Target,
  Wallet,
  Workflow,
} from 'lucide-react';
import { FeaturedVisualKind } from '@/types/project';

const FinzeFintechVisual = () => {
  const modules = [
    { label: 'Receipt OCR', icon: Receipt },
    { label: 'DistilBERT AI', icon: Cpu },
    { label: 'Budgets & Goals', icon: Target },
    { label: 'Recurring Bills', icon: Repeat },
  ];

  const categories = [
    { name: 'Food & Groceries', pct: 68, bar: 'bg-[#B4F72E]' },
    { name: 'Transport', pct: 44, bar: 'bg-emerald-400' },
    { name: 'Utilities', pct: 56, bar: 'bg-lime-300' },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#B4F72E]/25 bg-[#050705]/95 p-4 sm:p-5">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#B4F72E]/10 blur-2xl" />

      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Wallet className="h-4 w-4 text-[#B4F72E]" />
          <span className="font-mono text-xs font-semibold text-zinc-200">
            FINZE • MOBILE LEDGER
          </span>
        </div>
        <span className="rounded-full border border-[#B4F72E]/30 bg-[#B4F72E]/10 px-2 py-0.5 font-mono text-[10px] text-[#B4F72E]">
          Expo + Flask
        </span>
      </div>

      <div className="mt-4 space-y-2.5 rounded-xl border border-white/10 bg-[#0A0E0A]/90 p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          <span>DistilBERT Categorization</span>
          <span className="text-[#B4F72E]">Analytics</span>
        </div>
        {categories.map((cat) => (
          <div key={cat.name} className="space-y-1">
            <div className="flex justify-between text-[11px] text-zinc-300">
              <span>{cat.name}</span>
              <span className="font-mono text-zinc-500">Auto-tagged</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${cat.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className={`h-full rounded-full ${cat.bar}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.label}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0A0E0A]/90 px-3 py-2 text-xs text-zinc-200"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-[#B4F72E]" />
              <span className="truncate font-mono text-[11px]">{mod.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const LlmOrchestrationVisual = () => {
  const [policy, setPolicy] = useState<'linucb' | 'thompson'>('linucb');

  const models = [
    { name: 'Fast Local SLM', role: 'Low-latency path', active: policy === 'linucb' },
    { name: 'Balanced LLM', role: 'General tasks', active: policy === 'thompson' },
    { name: 'Reasoning LLM', role: 'Complex prompts', active: false },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#B4F72E]/25 bg-[#050705]/95 p-4 sm:p-5">
      <div className="pointer-events-none absolute -left-8 -top-8 h-36 w-36 rounded-full bg-[#B4F72E]/10 blur-2xl" />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="font-mono text-xs font-semibold text-[#B4F72E]">
          BANDIT ROUTING TOPOLOGY
        </span>
        <div className="flex rounded-lg border border-white/10 bg-[#0A0E0A] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setPolicy('linucb')}
            className={`rounded-md px-2 py-1 transition-colors ${
              policy === 'linucb'
                ? 'bg-[#B4F72E] font-semibold text-[#050705]'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            LinUCB
          </button>
          <button
            type="button"
            onClick={() => setPolicy('thompson')}
            className={`rounded-md px-2 py-1 transition-colors ${
              policy === 'thompson'
                ? 'bg-[#B4F72E] font-semibold text-[#050705]'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Thompson
          </button>
        </div>
      </div>

      <div className="mt-4 grid items-center gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#0A0E0A]/90 p-3 text-center">
          <p className="font-mono text-[10px] uppercase text-zinc-500">
            Input State
          </p>
          <p className="mt-1 font-mono text-xs font-semibold text-zinc-100">
            BGE-M3
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-[#B4F72E]">
            12-dim vector
          </p>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-[#B4F72E]/45 bg-[#B4F72E]/10 p-3 text-center shadow-glow-lime">
          <Cpu className="h-5 w-5 text-[#B4F72E]" />
          <p className="mt-1 font-mono text-[11px] font-bold text-zinc-50">
            {policy === 'linucb' ? 'LinUCB Core' : 'Thompson Core'}
          </p>
          <p className="font-mono text-[10px] text-[#B4F72E]">
            Ollama Router
          </p>
        </div>

        <div className="space-y-1.5">
          {models.map((m) => (
            <div
              key={m.name}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[10px] transition-colors ${
                m.active
                  ? 'border-[#B4F72E]/45 bg-[#B4F72E]/10 text-zinc-100'
                  : 'border-white/10 bg-[#0A0E0A]/80 text-zinc-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{m.name}</span>
                {m.active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B4F72E]" />
                )}
              </div>
              <span className="text-[9px] text-zinc-500">{m.role}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0A0E0A]/75 px-3 py-2 font-mono text-[10px] text-zinc-300">
        <span>Eval Score: 0.9456 vs 0.9108</span>
        <span className="text-[#B4F72E]">-43.09% eval latency • 269 tests</span>
      </div>
    </div>
  );
};

const DjAudioVisual = () => {
  const bars = [38, 72, 54, 88, 62, 92, 46, 78, 64, 84, 50, 70];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#050705]/95 p-4 sm:p-5">
      <div className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-emerald-500/10 blur-2xl" />

      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-mono text-xs font-semibold text-emerald-300">
          RELAX • DJ EVENT CONSOLE
        </span>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
          Expo SDK 54
        </span>
      </div>

      <div className="mt-4 flex h-24 items-end justify-between gap-1.5 rounded-xl border border-white/10 bg-[#0A0E0A]/90 px-4 py-3">
        {bars.map((height, idx) => (
          <motion.span
            key={idx}
            animate={{
              height: [
                `${Math.max(22, height - 24)}%`,
                `${height}%`,
                `${Math.max(26, height - 18)}%`,
              ],
            }}
            transition={{
              duration: 1.4 + (idx % 4) * 0.25,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            className="w-full rounded-t bg-gradient-to-t from-emerald-500/60 via-[#B4F72E]/80 to-lime-200"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0E0A]/90 p-2 text-zinc-200">
          <Calendar className="h-3.5 w-3.5 text-[#B4F72E]" />
          <span>Bookings</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0E0A]/90 p-2 text-zinc-200">
          <Wallet className="h-3.5 w-3.5 text-emerald-300" />
          <span>Dues Sync</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0E0A]/90 p-2 text-zinc-200">
          <FileText className="h-3.5 w-3.5 text-lime-200" />
          <span>PDF Invoice</span>
        </div>
      </div>
    </div>
  );
};

const AgenticGridVisual = () => {
  const nodes = [
    { id: '01', name: 'Task Input', role: 'Workflow Entry' },
    { id: '02', name: 'Coordinator', role: 'Grid Routing' },
    { id: '03', name: 'Execution Unit', role: 'Modular Step' },
    { id: '04', name: 'Output State', role: 'Result Graph' },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#B4F72E]/25 bg-[#050705]/95 p-4 sm:p-5">
      <div className="pointer-events-none absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-[#B4F72E]/10 blur-2xl" />

      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Workflow className="h-4 w-4 text-[#B4F72E]" />
          <span className="font-mono text-xs font-semibold text-[#B4F72E]">
            AGENTICGRID • WORKFLOW MESH
          </span>
        </div>
        <span className="font-mono text-[10px] text-zinc-400">
          Sachin12054/AgenticGrid
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {nodes.map((node) => (
          <div
            key={node.id}
            className="rounded-xl border border-white/10 bg-[#0A0E0A]/90 p-3 transition-colors hover:border-[#B4F72E]/45"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#B4F72E]">
                NODE {node.id}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B4F72E]" />
            </div>
            <p className="mt-1 text-xs font-semibold text-zinc-100">
              {node.name}
            </p>
            <p className="font-mono text-[10px] text-zinc-500">{node.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const GeneCopilotVisual = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-lime-300/25 bg-[#050705]/95 p-4 sm:p-5">
      <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-emerald-500/10 blur-2xl" />

      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Dna className="h-4 w-4 text-[#B4F72E]" />
          <span className="font-mono text-xs font-semibold text-lime-200">
            GENOMIC VARIANT PIPELINE
          </span>
        </div>
        <span className="rounded-full border border-[#B4F72E]/30 bg-[#B4F72E]/10 px-2 py-0.5 font-mono text-[10px] text-[#B4F72E]">
          VCF + SHAP + RAG
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono">
        <div className="rounded-xl border border-white/10 bg-[#0A0E0A]/90 p-2.5">
          <p className="text-[10px] text-zinc-500">VARIANTS</p>
          <p className="mt-1 text-sm font-bold text-zinc-100">2,168</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0A0E0A]/90 p-2.5">
          <p className="text-[10px] text-zinc-500">GENES</p>
          <p className="mt-1 text-sm font-bold text-zinc-100">530</p>
        </div>
        <div className="rounded-xl border border-[#B4F72E]/35 bg-[#B4F72E]/10 p-2.5">
          <p className="text-[10px] text-[#B4F72E]">PR-AUC</p>
          <p className="mt-1 text-sm font-bold text-[#B4F72E]">0.8360</p>
        </div>
      </div>

      <div className="mt-3 space-y-1.5 rounded-xl border border-white/10 bg-[#0A0E0A]/80 p-3 font-mono text-[11px] text-zinc-300">
        <div className="flex justify-between">
          <span>ROC-AUC</span>
          <span className="text-[#B4F72E]">0.7941</span>
        </div>
        <div className="flex justify-between">
          <span>Recall / Accuracy</span>
          <span className="text-emerald-300">73.8% / 71.82%</span>
        </div>
      </div>
    </div>
  );
};

const InterviewSenseVisual = () => {
  const wave = [24, 52, 76, 40, 88, 66, 94, 48, 72, 34, 68, 84, 56, 42, 64, 30];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#B4F72E]/25 bg-[#050705]/95 p-4 sm:p-5">
      <div className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-[#B4F72E]/10 blur-2xl" />

      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Mic className="h-4 w-4 text-[#B4F72E]" />
          <span className="font-mono text-xs font-semibold text-zinc-100">
            ACOUSTIC &amp; SPEECH TIMELINE
          </span>
        </div>
        <span className="font-mono text-[10px] text-zinc-400">
          Faster-Whisper + Wav2Vec2
        </span>
      </div>

      <div className="mt-4 flex h-20 items-center justify-between gap-1 rounded-xl border border-white/10 bg-[#0A0E0A]/90 px-3">
        {wave.map((val, idx) => (
          <motion.span
            key={idx}
            animate={{
              scaleY: [0.65, 1, 0.72],
            }}
            transition={{
              duration: 1.1 + (idx % 5) * 0.2,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            className="w-full origin-center rounded-full bg-gradient-to-b from-[#B4F72E] to-emerald-500"
            style={{ height: `${val}%` }}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0A0E0A]/80 px-3 py-2 font-mono text-[10px] text-zinc-300">
        <span className="inline-flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5 text-[#B4F72E]" />
          PyAV + Praat-Parselmouth
        </span>
        <span className="text-[#B4F72E]">90 backend • 5 HTTP • 7 UI tests</span>
      </div>
    </div>
  );
};

export const FeaturedProjectVisual = ({ kind }: { kind?: FeaturedVisualKind }) => {
  switch (kind) {
    case 'finze-fintech':
      return <FinzeFintechVisual />;
    case 'llm-orchestration':
      return <LlmOrchestrationVisual />;
    case 'dj-audio':
      return <DjAudioVisual />;
    case 'agentic-grid':
      return <AgenticGridVisual />;
    case 'gene-copilot':
      return <GeneCopilotVisual />;
    case 'interviewsense-audio':
      return <InterviewSenseVisual />;
    default:
      return null;
  }
};
