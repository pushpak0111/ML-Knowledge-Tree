# PROJECT: Interactive Machine Learning Knowledge Tree

You are my senior full-stack developer. Before writing any code, read this entire brief, then follow "FIRST TASK" at the bottom.

## 1. What I'm building
A personal, interactive Machine Learning knowledge base. The main navigation is an expandable/collapsible tree, inspired by the hierarchy of neetcode.io. It is NOT a DSA roadmap, NOT a coding practice platform, and NOT a generic mind-map app.

Behaviour:
- The front page shows ONLY one node: "Machine Learning".
- Clicking a node does two things at once:
  1. Opens that topic's notes in a side panel (definition, diagram, basic explanation, example).
  2. Expands its child nodes (e.g. Machine Learning → Supervised, Unsupervised, Reinforcement).
- Clicking an expanded node again collapses its children.
- Nesting is unlimited.
- High-level topics have simple, beginner-friendly notes. Algorithm-level nodes have full notes: formula, detailed explanation, worked example, Python code.
- Any concept mentioned inside notes (e.g. "cost function", "overfitting") is a clickable link to that concept's single page. If I forget what a term means, one click takes me there, and I can come back with a Back button.

## 2. Data model (MOST IMPORTANT)
My content will change and grow daily, and the structure will be rearranged often. So **content must live in data files, never hard-coded in components.**

- `src/data/tree.json` holds the hierarchy only: `{ id, title, type, parentId, order, summary, tags }`.
  - `type` is one of: `concept | algorithm | technique | metric | tool | category`.
  - `id` is a unique kebab-case slug, e.g. `linear-regression`. Ids never change, even when a node is moved.
- `src/content/<id>.md` holds the notes for each node, with YAML frontmatter (`id`, `title`, `type`, `prerequisites: []`, `related: []`).
- Cross-links inside Markdown use the syntax `[[cost-function]]` or `[[cost-function|the cost]]`.
- One concept = one note = one place. Never duplicate notes. A concept can be *referenced* from many branches and can appear in the tree under several parents through references, but the content exists once.
- Backlinks are computed automatically at build or load time: the "Used in / Mentioned in" section on every page lists all notes that link to it.
- A build-time validation script must fail loudly on: broken `[[links]]`, duplicate ids, orphan nodes, missing note files, and cycles in the parent chain.
- Moving a branch = changing `parentId` in `tree.json` only. No other file should need to change.

## 3. Recommended tech stack
- Vite + React + TypeScript
- Tailwind CSS
- React Flow (`@xyflow/react`) for the tree canvas, with custom node components
- `dagre` or `elkjs` for automatic left-to-right tree layout, re-run on every expand/collapse, with animated transitions
- Zustand for state (expanded set, selected node, navigation history, progress, favorites)
- `react-markdown` + `remark-gfm` + `remark-math` + `rehype-katex` (formulas) + `rehype-highlight` or Shiki (code blocks with a copy button)
- Mermaid for diagrams inside notes
- Fuse.js for fuzzy search across titles, summaries and note bodies (Ctrl+K command palette)
- localStorage for personal state (progress, favorites, recently viewed, expanded nodes)
- The app must build to a fully static site (GitHub Pages / Netlify / Vercel). No backend for now.
- Load notes with `import.meta.glob('/src/content/*.md', { query: '?raw', eager: true })`, so adding a note file is all that's needed.

## 4. Features, in priority order
**Must have (Phases 1–4)**
1. Expandable/collapsible tree, unlimited depth, smooth animation, auto layout, zoom and pan, "fit view" button.
2. Notes side panel that opens on node click, with a rendered Markdown page.
3. Clickable `[[concept]]` links that jump to the concept, expand the tree path to it, and highlight it.
4. Back/Forward navigation history and clickable breadcrumbs (Machine Learning › Supervised › Regression › Linear Regression).
5. Hover preview: hovering a linked term shows a 2-line summary without leaving the page.
6. "Used in / Mentioned in" backlinks and a "Prerequisites" box on each note.
7. Search with Ctrl+K command palette.
8. KaTeX formulas, syntax-highlighted code with copy button, Mermaid diagrams, images.

**Should have (Phases 5–6)**
9. Progress tracking per node (Not started / Learning / Revising / Done), shown as a coloured dot on the tree.
10. Favorites and Recently Viewed.
11. Focus mode: collapse everything except the current branch.
12. "Quick Summary / Full Detail" toggle on notes (a `## Summary` section in the Markdown).
13. In-app editing: add child, rename, delete, drag to reorder or move branches, edit notes with live preview.
14. Export/import the whole knowledge base as JSON, and export a note as Markdown.

**Nice to have (Phase 7)**
15. Interview Questions / quiz section on each note.
16. Dark theme default (light theme optional), keyboard navigation, mobile-friendly layout.

## 5. UI layout
- **Left sidebar:** app title, search, All Topics (flat list), Favorites, Recently Viewed, progress summary.
- **Centre:** React Flow tree canvas. Nodes are small cards: title, type icon, progress dot, expand/collapse chevron. Edges are smooth lines. Minimal clutter. Do NOT show the whole tree by default.
- **Right panel:** the notes page for the selected node, with breadcrumbs, back button, prerequisites, content, related concepts, backlinks.
- Clean, modern, developer-oriented dark theme. Use different node colours per `type`. Responsive: on mobile, the notes panel becomes a full-screen drawer.

## 6. Note templates (by node type)
- **category/concept** (e.g. Machine Learning, Supervised Learning): Definition · Intuition · Diagram · Simple example · Why it matters · Sub-topics (auto-generated from the tree) · Related concepts.
- **algorithm** (e.g. Linear Regression): Definition · Intuition · Why it's used · How it works · Mathematical explanation · Key formulas · Assumptions · Cost function · Optimization (e.g. gradient descent) · Python from scratch · scikit-learn implementation · Example dataset · Evaluation metrics · Advantages/Disadvantages · Limitations · Real-world applications · Interview questions · Related concepts.
- **technique/metric/tool:** Definition · When to use · How it works · Example/code · Pitfalls · Related concepts.
Templates are guidance only. Missing sections are simply omitted, and nothing in the code should depend on a fixed set of headings.

## 7. Content rules (for when I give you notes)
- Preserve my wording and my examples. Organise and clean them, don't rewrite them.
- Anything you add that was NOT in my notes must be marked with the tag `> ✦ Added by AI`, so I can see what came from me and what didn't.
- If two sources explain the same concept differently, show both and ask me which to keep.
- Place each topic at its correct place in the hierarchy, not in the order I learned it, and tell me where you placed it.

## 8. Seed content: Day 1 (use this to test the prototype)
Source material: ML intro slides, Supervised/Unsupervised slides ("what AI can and can't do"), a Pandas notebook, and two CSVs (`Employee_attrition.csv`, 1470 rows × 35 cols, target `Attrition`; `MarketArrivals.csv`, 10227 rows × 10 cols).

Initial tree:
- machine-learning
  - ai-vs-ml-vs-dl
  - supervised-learning → regression, classification, forecasting, recommendation-systems
  - unsupervised-learning → clustering, association-rule-learning, outlier-detection
  - reinforcement-learning (agent, environment, feedback, exploration vs exploitation)
  - ml-model-building-flow
    - training-and-testing
      - data-splitting → random-split, stratified-split, k-fold (incl. stratified k-fold), loocv, shuffle-split
  - how-to-approach-an-ml-project
  - improving-model-performance
  - limits-of-ai (what AI can do easily / with effort / can't do; data drift, concept drift, bad data sources; adversarial attacks)
  - pandas-basics (code from my notebook: `read_csv`, `info`, `mean`, `loc`, `groupby`, `mode`, `drop_duplicates`)

Build ONLY this small set first. Do not populate the whole ML syllabus. A working tree matters more than lots of content.

## 9. Development phases
1. Interactive expand/collapse tree with auto layout, using the seed data.
2. Notes panel + Markdown rendering (KaTeX, code, Mermaid).
3. Cross-links, hover preview, backlinks, history, breadcrumbs.
4. Search + validation script.
5. Progress, favorites, recents, focus mode.
6. Editing/node management + JSON export/import.
7. Polish: UI, mobile, performance.
Finish and show me each phase before starting the next.

## 10. Working rules for you (Cursor)
- Create `CONVENTIONS.md` and a `.cursor/rules` file capturing: the data model in section 2, id naming, link syntax, note templates, and "never hard-code content in components".
- Keep components small and typed. Put tree logic (build tree from flat data, layout, expand/collapse) in pure, testable functions.
- Prefer boring, well-known libraries over clever custom code.
- After each phase, run the app and the validation script and tell me what works.
- If a requirement is ambiguous, ask me one short question instead of guessing.

## FIRST TASK (do not write app code yet)
1. Summarise your understanding of this project in 8–10 lines.
2. Propose the architecture and folder structure.
3. Explain how unlimited nesting, cross-linking without duplication, and auto layout will work.
4. Describe the initial UI with an ASCII wireframe.
5. List any risks or decisions you need from me.
Then wait for my approval before starting Phase 1.