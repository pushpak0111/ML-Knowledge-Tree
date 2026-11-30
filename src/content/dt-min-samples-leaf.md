---
id: dt-min-samples-leaf
title: "min_samples_leaf"
type: technique
prerequisites: []
related: ["overfitting", "pruning"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

- **Split only if the minimum number of samples is present in the branch.**
- **Controls overfitting.**
- Values: **int** → minimum number required; **float** → minimum fraction of samples required.
- The best value needs to be searched by fine tuning.

See [[overfitting]] and [[pruning]]. Part of [[dt-parameters]].
