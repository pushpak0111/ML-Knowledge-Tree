---
id: dt-max-features
title: "max_features"
type: technique
prerequisites: []
related: ["dt-splitter"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

- The number of features to consider when looking for the **best split**. If not set, **all features** are considered.
- Randomly select a specific number of features at the time of the split, not the maximum.
- Values: an **int** to select the given number of features. If there are **too many features** use **"sqrt"** or **"log2"**.
- The best value needs to be fine tuned.

Part of [[dt-parameters]].
