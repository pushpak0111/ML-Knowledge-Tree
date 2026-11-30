import { Handle, Position, type NodeProps } from '@xyflow/react';
import { NODE_HEIGHT, NODE_WIDTH, type TopicFlowNode } from '../../lib/layout';
import { TYPE_STYLE } from './typeStyle';

export function TopicNode({ data }: NodeProps<TopicFlowNode>) {
  const style = TYPE_STYLE[data.nodeType];
  const Icon = style.icon;
  const isCategory = data.nodeType === 'category';

  return (
    <div
      title={data.summary}
      style={{ width: NODE_WIDTH, minHeight: NODE_HEIGHT }}
      className={`relative flex items-center gap-2.5 overflow-hidden rounded-lg bg-[var(--surface)] pr-3 pl-4 py-3 shadow-sm transition-opacity ${
        isCategory ? 'border-2' : 'border'
      } ${style.border} ${data.active ? 'ring-2 ring-[var(--accent)]' : ''} ${
        data.dimmed ? 'opacity-25' : 'opacity-100'
      }`}
    >
      {/* Subtle tinted background over opaque surface base */}
      <span className={`pointer-events-none absolute inset-0 ${style.bg}`} aria-hidden />
      {/* 4px coloured left bar */}
      <span className={`pointer-events-none absolute inset-y-0 left-0 w-1 ${style.bar}`} aria-hidden />
      {/* Reserved top-right slot for future progress indicator (neutral, not type-coloured) */}
      <span
        className="pointer-events-none absolute top-2 right-2 h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)]"
        aria-hidden
      />

      <Handle type="target" position={Position.Left} className="!h-2 !w-2 !border-0 !bg-[var(--text-subtle)]" style={{ top: '50%' }} />
      <Icon className={`relative h-4 w-4 shrink-0 ${style.text}`} aria-hidden />
      <span className="relative min-w-0 flex-1 pr-2">
        {/* Title wraps to two lines max */}
        <span
          className={`block text-[17px] leading-snug text-[var(--text)] ${isCategory ? 'font-bold' : 'font-medium'}`}
          style={{
            display: '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 2,
            overflow: 'hidden',
          }}
        >
          {data.title}
        </span>
      </span>
      <span className="relative shrink-0">
        {data.hasChildren ? <Chevron expanded={data.expanded} /> : <span className="block w-4" />}
      </span>
      <Handle type="source" position={Position.Right} className="!h-2 !w-2 !border-0 !bg-[var(--text-subtle)]" style={{ top: '50%' }} />
    </div>
  );
}

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${expanded ? 'rotate-90' : ''}`}
      aria-hidden
    >
      <path
        d="M7 5l6 5-6 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
