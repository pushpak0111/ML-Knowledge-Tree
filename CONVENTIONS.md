# Conventions

Personal Machine Learning knowledge base. The tree is navigation. Each concept has one note.

## Where content lives

| Concern | File | Hard-code in React? |
| --- | --- | --- |
| Hierarchy | `src/data/tree.json` | No |
| Notes | `src/content/<id>.md` | No |
| Expanded nodes, selection chrome | Zustand, later localStorage | UI state only |

Adding a topic means one tree row and one markdown file. No component should list topic ids or titles.

`tree.json` is a flat array:

```json
{
  "id": "regression",
  "title": "Regression",
  "type": "category",
  "parentId": "supervised-learning",
  "order": 0,
  "summary": "Predict a continuous number.",
  "tags": []
}
```

- `id`: stable kebab-case slug. Never change it to rename or move a topic.
- `type`: `concept`, `algorithm`, `technique`, `metric`, `tool`, or `category`.
- `parentId`: one parent, or `null` for the single root. Moving a branch changes this field only.
- `order`: sibling sort key. Unique among children of the same parent.
- Loaders ignore unknown fields so a future reference-node field can be added without a migration.

Notes use YAML frontmatter:

```md
---
id: regression
title: Regression
type: category
prerequisites:
  - supervised-learning
related:
  - classification
alsoRelevantTo: []
---
```

`alsoRelevantTo` is optional. The panel shows it as links. It never creates a second tree card.

## Links

Inside a note body:

- `[[cost-function]]`
- `[[cost-function|the cost]]`

Targets are ids. Code spans are not links. One concept, one file. Mention it from as many notes as you like.

Hash routes address a topic at `/#/<id>`, for example `/#/regression`.

## Note shape

Headings are guidance. The app does not require a fixed set of sections. Omit anything you do not have.

- **category / concept:** Definition, intuition, diagram, simple example, why it matters, sub-topics (from the tree), related concepts.
- **algorithm:** Definition through related concepts, including formula, assumptions, Python, metrics, and interview questions when you have them.
- **technique / metric / tool:** Definition, when to use, how it works, example, pitfalls, related concepts.

When real notes arrive, keep the author's wording. Anything added that was not in those notes is marked:

```md
> ✦ Added by AI
```

## Validation

`npm run validate` reads `tree.json` and `src/content/*.md`. `npm run build` runs it first and stops on failure.

It fails on:

- broken `[[links]]`, `prerequisites`, `related`, or `alsoRelevantTo`
- duplicate ids
- orphan nodes (missing parent) and notes with no tree row
- missing `src/content/<id>.md`
- a cycle in `parentId`
- id / title / type disagreement between the tree row and the note
- more than one root

## Phase 1 seed placement

Regression and classification are children of **Supervised Learning**, not of Reinforcement Learning.

```
machine-learning
  supervised-learning
    regression
    classification
  unsupervised-learning
  reinforcement-learning
```

These six files are placeholders. Replace the markdown, and edit `tree.json` when the hierarchy changes. No component change is required.

## Later phases (do not build early)

- Phase 2 renders Markdown (KaTeX, code, Mermaid).
- Phase 3 turns `[[links]]` into clicks, with hover preview, backlinks, and in-app history. Browser Back already follows the hash.
- Phase 6 editing writes a localStorage overlay and exports JSON. The static app does not rewrite `tree.json`.
