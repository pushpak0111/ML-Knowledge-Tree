---
id: overfitting
title: "Overfitting"
type: concept
prerequisites: []
related: ["pruning", "k-fold", "dt-advantages-disadvantages"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

## Overfitting in decision trees
- **The biggest problem in decision trees.**
- Performance on **training data increases**, but performance on **test data decreases after a threshold.**
- The **model cannot generalise for new data.**

Your hand-drawn graph: accuracy (0.5 to 0.9) on the Y axis; the **training** curve keeps rising while the **test** curve rises first and then falls.

## Solutions
1. Fine tune **min_samples_leaf** ([[dt-min-samples-leaf]]).
2. Fine tune the **depth of the tree** ([[dt-max-depth]]).
3. Use **cross validation** rather than just a train-test split ([[k-fold]]).
4. Use **ensemble learning** rather than just a single tree.

Also see [[pruning]]. This is a more specific case of [[improving-model-performance]].
