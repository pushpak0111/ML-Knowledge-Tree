---
id: tree-growth-strategies
title: Level-wise, Symmetric and Leaf-wise Tree Growth
type: concept
prerequisites: []
related:
- catboost
- xgboost
- lightgbm
- decision-tree
alsoRelevantTo: []
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Tree growth strategy determines which node to split next and whether nodes share split rules. The lecture contrasts CatBoost's balanced trees with LightGBM's leaf-wise approach and shows XGBoost between them.

> ✦ Added by AI — diagrams, comparison and worked example.

## Level-wise / depth-wise growth
Expand nodes at a given depth before moving deeper, subject to stopping and gain criteria. Splits at the same depth may differ. A depth-wise tree is not necessarily perfectly balanced.

```mermaid
flowchart TD
 R[Root] --> A[Split X1]
 R --> B[Split X2]
 A --> C[Leaf]
 A --> D[Leaf]
 B --> E[Leaf]
 B --> F[Leaf]
```

## Symmetric growth
CatBoost's default symmetric trees use the same split rule across all nodes of a level. For depth d, a full symmetric tree has $2^d$ leaves. A depth-3 tree has eight leaves.

```mermaid
flowchart TD
 R[Split X1] --> A[Split X2]
 R --> B[Split X2]
 A --> C[Leaf]
 A --> D[Leaf]
 B --> E[Leaf]
 B --> F[Leaf]
```

## Leaf-wise / best-first growth
Choose the leaf with the greatest available loss reduction. If gains are 15, 8 and 3, the first leaf is chosen. Its child may then have gain 12, so the deeper child can be split before a shallower leaf with gain 8.

```mermaid
flowchart TD
 R[Root] --> A[Best leaf]
 R --> B[Leaf]
 A --> C[Best child]
 A --> D[Leaf]
 C --> E[Leaf]
 C --> F[Leaf]
```

## Comparison
| Property | Depth-wise | Symmetric | Leaf-wise |
|---|---|---|---|
| Selection | Current depth | Shared rule for level | Highest available gain |
| Tree shape | May vary | Full symmetric by default | Often uneven |
| Example | XGBoost depthwise | CatBoost SymmetricTree | LightGBM |
| Main control | max_depth | depth | num_leaves / max_depth |

XGBoost also supports loss-guided growth; CatBoost has alternative policies. These are typical choices, not permanent restrictions. The best strategy depends on validation results and runtime constraints.

## Interview questions
**Does a balanced tree always generalize better?** No. **Can leaf-wise growth overfit?** Yes, especially with small leaves. **What distinguishes symmetric from ordinary depth-wise?** Same split condition at a depth.

## References
- Day 6 slide 16 tree growth illustration and handwritten comparison.
- [XGBoost parameters](https://xgboost.readthedocs.io/en/stable/parameter.html)
- [CatBoost training parameters](https://catboost.ai/docs/en/references/training-parameters/common)
- [LightGBM features](https://lightgbm.readthedocs.io/en/stable/Features.html)
