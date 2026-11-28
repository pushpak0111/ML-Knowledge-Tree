import { Cpu, Folder, Gauge, Lightbulb, Terminal, Wrench, type LucideIcon } from 'lucide-react';
import type { NodeType } from '../../types/knowledge';

export type TypeStyleConfig = {
  label: string;
  icon: LucideIcon;
  bar: string;
  bg: string;
  border: string;
  badgeBg: string;
  text: string;
  dot: string;
};

export const TYPE_STYLE: Record<NodeType, TypeStyleConfig> = {
  category: {
    label: 'Category',
    icon: Folder,
    bar: 'bg-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/55',
    badgeBg: 'bg-blue-500/15 border-blue-500/35',
    text: 'text-blue-300',
    dot: 'bg-blue-400',
  },
  concept: {
    label: 'Concept',
    icon: Lightbulb,
    bar: 'bg-purple-500',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/45',
    badgeBg: 'bg-purple-500/15 border-purple-500/35',
    text: 'text-purple-300',
    dot: 'bg-purple-400',
  },
  algorithm: {
    label: 'Algorithm',
    icon: Cpu,
    bar: 'bg-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/45',
    badgeBg: 'bg-emerald-500/15 border-emerald-500/35',
    text: 'text-emerald-300',
    dot: 'bg-emerald-400',
  },
  technique: {
    label: 'Technique',
    icon: Wrench,
    bar: 'bg-orange-500',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/45',
    badgeBg: 'bg-orange-500/15 border-orange-500/35',
    text: 'text-orange-300',
    dot: 'bg-orange-400',
  },
  metric: {
    label: 'Metric',
    icon: Gauge,
    bar: 'bg-rose-500',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/45',
    badgeBg: 'bg-rose-500/15 border-rose-500/35',
    text: 'text-rose-300',
    dot: 'bg-rose-400',
  },
  tool: {
    label: 'Tool',
    icon: Terminal,
    bar: 'bg-teal-500',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/45',
    badgeBg: 'bg-teal-500/15 border-teal-500/35',
    text: 'text-teal-300',
    dot: 'bg-teal-400',
  },
};
