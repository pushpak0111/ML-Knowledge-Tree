---
id: dt-splitter
title: "splitter"
type: technique
prerequisites: []
related: ["dt-max-features"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

The **way to search the feature / column and the split value** for that column at every node:
1. **Best split (default):** consider all features (max_features) for the current node and select the best out of all possible splits.
2. **Random split:** select a random split from all possible splits for the current node.

Part of [[dt-parameters]].
