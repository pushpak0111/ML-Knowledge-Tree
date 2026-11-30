---
id: pruning
title: "Pruning in Decision Trees"
type: technique
prerequisites: []
related: ["dt-max-depth", "dt-min-samples-leaf", "dt-ccp-alpha", "overfitting"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

Pruning is used for **regularization.** Pruning means removing sub-nodes of a decision node.

There are two types:
1. **Pre-pruning:** `max_depth`, `min_samples_leaf`. We don't let the tree grow in the first place. ([[dt-max-depth]], [[dt-min-samples-leaf]])
2. **Post-pruning:** `ccp_alpha`. ([[dt-ccp-alpha]])

**Advantage:** used to avoid overfitting ([[overfitting]]). Part of [[decision-tree]].
