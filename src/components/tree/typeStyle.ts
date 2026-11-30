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
    bar: 'bg-blue-600 dark:bg-blue-500',
    bg: 'bg-blue-500/8 dark:bg-blue-500/10',
    border: 'border-blue-500/45 dark:border-blue-500/55',
    badgeBg: 'bg-blue-500/12 border-blue-500/35 dark:bg-blue-500/15 dark:border-blue-500/35',
    text: 'text-blue-700 dark:text-blue-300',
    dot: 'bg-blue-500 dark:bg-blue-400',
  },
  concept: {
    label: 'Concept',
    icon: Lightbulb,
    bar: 'bg-purple-600 dark:bg-purple-500',
    bg: 'bg-purple-500/8 dark:bg-purple-500/10',
    border: 'border-purple-500/40 dark:border-purple-500/45',
    badgeBg: 'bg-purple-500/12 border-purple-500/35 dark:bg-purple-500/15 dark:border-purple-500/35',
    text: 'text-purple-700 dark:text-purple-300',
    dot: 'bg-purple-500 dark:bg-purple-400',
  },
  algorithm: {
    label: 'Algorithm',
    icon: Cpu,
    bar: 'bg-emerald-600 dark:bg-emerald-500',
    bg: 'bg-emerald-500/8 dark:bg-emerald-500/10',
    border: 'border-emerald-500/40 dark:border-emerald-500/45',
    badgeBg: 'bg-emerald-500/12 border-emerald-500/35 dark:bg-emerald-500/15 dark:border-emerald-500/35',
    text: 'text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  technique: {
    label: 'Technique',
    icon: Wrench,
    bar: 'bg-orange-600 dark:bg-orange-500',
    bg: 'bg-orange-500/8 dark:bg-orange-500/10',
    border: 'border-orange-500/40 dark:border-orange-500/45',
    badgeBg: 'bg-orange-500/12 border-orange-500/35 dark:bg-orange-500/15 dark:border-orange-500/35',
    text: 'text-orange-700 dark:text-orange-300',
    dot: 'bg-orange-500 dark:bg-orange-400',
  },
  metric: {
    label: 'Metric',
    icon: Gauge,
    bar: 'bg-rose-600 dark:bg-rose-500',
    bg: 'bg-rose-500/8 dark:bg-rose-500/10',
    border: 'border-rose-500/40 dark:border-rose-500/45',
    badgeBg: 'bg-rose-500/12 border-rose-500/35 dark:bg-rose-500/15 dark:border-rose-500/35',
    text: 'text-rose-700 dark:text-rose-300',
    dot: 'bg-rose-500 dark:bg-rose-400',
  },
  tool: {
    label: 'Tool',
    icon: Terminal,
    bar: 'bg-teal-600 dark:bg-teal-500',
    bg: 'bg-teal-500/8 dark:bg-teal-500/10',
    border: 'border-teal-500/40 dark:border-teal-500/45',
    badgeBg: 'bg-teal-500/12 border-teal-500/35 dark:bg-teal-500/15 dark:border-teal-500/35',
    text: 'text-teal-700 dark:text-teal-300',
    dot: 'bg-teal-500 dark:bg-teal-400',
  },
};
