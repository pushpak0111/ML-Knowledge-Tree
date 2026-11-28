import { Handle, Position, type NodeProps } from '@xyflow/react';
import { NODE_HEIGHT, NODE_WIDTH, type TopicFlowNode } from '../../lib/layout';
import { TYPE_STYLE } from './typeStyle';

export function TopicNode({ data }: NodeProps<TopicFlowNode>) {
  const style = TYPE_STYLE[data.nodeType];

  return (
    <div
      title={data.summary}
      style={{ width: NODE_WIDTH, minHeight: NODE_HEIGHT }}
      className={`flex items-start gap-2.5 rounded-lg border bg-zinc-900 px-3 py-3 shadow-sm ${style.border} ${
        data.active ? 'ring-2 ring-sky-400' : ''
      }`}
    >
      <Handle type="target" position={Position.Left} className="!h-2 !w-2 !border-0 !bg-zinc-500" style={{ top: '50%' }} />
      <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${style.dot}`} aria-hidden />
      <span className="min-w-0 flex-1">
        <span className={`block text-[10px] font-medium uppercase tracking-wide ${style.text}`}>
          {style.label}
        </span>
        {/* Title wraps to two lines max */}
        <span
          className="mt-0.5 block text-[17px] font-medium leading-snug text-zinc-100"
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
      {data.hasChildren ? <Chevron expanded={data.expanded} /> : <span className="w-4 shrink-0" />}
      <Handle type="source" position={Position.Right} className="!h-2 !w-2 !border-0 !bg-zinc-500" style={{ top: '50%' }} />
    </div>
  );
}

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform ${expanded ? 'rotate-90' : ''}`}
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
