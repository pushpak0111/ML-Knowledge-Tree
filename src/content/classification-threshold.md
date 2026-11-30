---
id: classification-threshold
title: "Classification Threshold (Operating Point)"
type: concept
prerequisites: []
related: ["logistic-regression", "knn"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

- A classifier **always gives the probability of each class.**
- **Based on the threshold** (also known as the **operating point**), the classifier decides the output label.
- The threshold is always between 0 and 1. The default is **0.5**, like the sigmoid ([[sigmoid-function]]).
- Example: Not a cancer / cancer → probabilities = [0.9, 0.1].
- The outputs need to be evaluated to improve the classifier: [[classification-evaluation]].

Changing the threshold changes the labels, which is what [[roc-auc]] and [[precision-recall-curve]] study.
