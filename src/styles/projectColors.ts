import { ProjectAccent } from '@/types/project';

export const projectAccentStyles: Record<
  ProjectAccent,
  {
    badge: string;
    border: string;
    dot: string;
    text: string;
    glow: string;
  }
> = {
  sky: {
    badge: 'border-[#B4F72E]/30 bg-[#B4F72E]/10 text-[#B4F72E]',
    border: 'hover:border-[#B4F72E]/45',
    dot: 'bg-[#B4F72E]',
    text: 'text-[#B4F72E]',
    glow: 'from-[#B4F72E]/12 via-transparent to-transparent',
  },
  violet: {
    badge: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    border: 'hover:border-emerald-400/45',
    dot: 'bg-emerald-400',
    text: 'text-emerald-300',
    glow: 'from-emerald-500/12 via-transparent to-transparent',
  },
  cyan: {
    badge: 'border-lime-300/30 bg-lime-300/10 text-lime-200',
    border: 'hover:border-lime-300/45',
    dot: 'bg-lime-300',
    text: 'text-lime-200',
    glow: 'from-lime-400/12 via-transparent to-transparent',
  },
  emerald: {
    badge: 'border-[#B4F72E]/30 bg-[#B4F72E]/10 text-[#B4F72E]',
    border: 'hover:border-[#B4F72E]/45',
    dot: 'bg-[#B4F72E]',
    text: 'text-[#B4F72E]',
    glow: 'from-[#B4F72E]/12 via-transparent to-transparent',
  },
  amber: {
    badge: 'border-green-400/30 bg-green-400/10 text-green-300',
    border: 'hover:border-green-400/45',
    dot: 'bg-green-400',
    text: 'text-green-300',
    glow: 'from-green-500/12 via-transparent to-transparent',
  },
};
