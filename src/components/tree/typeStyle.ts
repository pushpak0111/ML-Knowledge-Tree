import type { NodeType } from '../../types/knowledge';

export const TYPE_STYLE: Record<NodeType, { label: string; dot: string; border: string; text: string }> = {
  category: { label: 'Category', dot: 'bg-sky-400', border: 'border-sky-800/80', text: 'text-sky-300' },
  concept: { label: 'Concept', dot: 'bg-violet-400', border: 'border-violet-800/80', text: 'text-violet-300' },
  algorithm: { label: 'Algorithm', dot: 'bg-emerald-400', border: 'border-emerald-800/80', text: 'text-emerald-300' },
  technique: { label: 'Technique', dot: 'bg-amber-400', border: 'border-amber-800/80', text: 'text-amber-300' },
  metric: { label: 'Metric', dot: 'bg-rose-400', border: 'border-rose-800/80', text: 'text-rose-300' },
  tool: { label: 'Tool', dot: 'bg-orange-400', border: 'border-orange-800/80', text: 'text-orange-300' },
};
