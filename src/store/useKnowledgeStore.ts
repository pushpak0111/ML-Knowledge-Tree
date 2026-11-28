import { create } from 'zustand';

type KnowledgeState = {
  expandedIds: string[];
  selectedId: string | null;
  history: string[];
  historyIndex: number;
  keepBranchesOpen: boolean;

  toggleExpanded: (id: string) => void;
  reveal: (ids: string[]) => void;
  collapseSubtreeOf: (parentId: string, keepId: string | null, childrenOf: Map<string, { id: string }[]>) => void;
  navigate: (id: string, childrenOf: Map<string, { id: string }[]>) => void;
  goBack: () => string | null;
  goForward: () => string | null;
  setKeepBranchesOpen: (v: boolean) => void;
};

function collectDescendants(id: string, childrenOf: Map<string, { id: string }[]>): string[] {
  const result: string[] = [];
  const queue = [...(childrenOf.get(id) ?? [])];
  while (queue.length > 0) {
    const node = queue.shift()!;
    result.push(node.id);
    queue.push(...(childrenOf.get(node.id) ?? []));
  }
  return result;
}

export const useKnowledgeStore = create<KnowledgeState>((set, get) => ({
  expandedIds: [],
  selectedId: null,
  history: [],
  historyIndex: -1,
  keepBranchesOpen: false,

  toggleExpanded: (id) =>
    set((state) => ({
      expandedIds: state.expandedIds.includes(id)
        ? state.expandedIds.filter((item) => item !== id)
        : [...state.expandedIds, id],
    })),

  reveal: (ids) =>
    set((state) => {
      const next = new Set(state.expandedIds);
      let changed = false;
      for (const id of ids) {
        if (!next.has(id)) {
          next.add(id);
          changed = true;
        }
      }
      return changed ? { expandedIds: [...next] } : state;
    }),

  collapseSubtreeOf: (parentId, keepId, childrenOf) =>
    set((state) => {
      const siblings = childrenOf.get(parentId) ?? [];
      const toCollapse = new Set<string>();
      for (const sibling of siblings) {
        if (sibling.id === keepId) continue;
        const desc = collectDescendants(sibling.id, childrenOf);
        toCollapse.add(sibling.id);
        for (const d of desc) toCollapse.add(d);
      }
      const next = state.expandedIds.filter((id) => !toCollapse.has(id));
      return { expandedIds: next };
    }),

  navigate: (id, _childrenOf) =>
    set((state) => {
      // Build new history
      const newHistory = [...state.history.slice(0, state.historyIndex + 1), id];
      return {
        selectedId: id,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    }),

  goBack: () => {
    const { history, historyIndex } = get();
    if (historyIndex <= 0) return null;
    const newIndex = historyIndex - 1;
    const id = history[newIndex];
    set({ historyIndex: newIndex, selectedId: id });
    return id;
  },

  goForward: () => {
    const { history, historyIndex } = get();
    if (historyIndex >= history.length - 1) return null;
    const newIndex = historyIndex + 1;
    const id = history[newIndex];
    set({ historyIndex: newIndex, selectedId: id });
    return id;
  },

  setKeepBranchesOpen: (v) => set({ keepBranchesOpen: v }),
}));
