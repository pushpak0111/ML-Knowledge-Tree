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
source: Day 6 lecture slides + handwritten notes
---

## Lecture diagram (slide 16 and handwritten comparison)
CatBoost is drawn as balanced, level-wise splitting; LightGBM is drawn as imbalanced, leaf-based splitting. XGBoost is shown with level-based growth.

```mermaid
flowchart TD
 subgraph S[Symmetric or level-based illustration]
 A[Root] --> B[Left]
 A --> C[Right]
 B --> D[Leaf]
 B --> E[Leaf]
 C --> F[Leaf]
 C --> G[Leaf]
 end
 subgraph L[Leaf-wise illustration]
 H[Root] --> I[Best leaf]
 H --> J[Leaf]
 I --> K[Best leaf]
 I --> M[Leaf]
 K --> N[Leaf]
 K --> O[Leaf]
 end
```
> ✦ Added by AI (redrawn diagram and distinctions): Symmetric CatBoost trees use the same split rule across a depth. XGBoost depth-wise growth does not require identical split rules or fully balanced trees; loss-guided growth is also available. LightGBM expands the leaf with greatest gain.

| Method | Typical growth | Trade-off |
|---|---|---|
| [[catboost]] | Symmetric | Regular structure |
| [[xgboost]] | Depth-wise or loss-guided | Flexible optimized growth |
| [[lightgbm]] | Leaf-wise | Efficient gain, may need depth/leaf limits |

Compare [[dt-max-depth]] and [[pruning]].
