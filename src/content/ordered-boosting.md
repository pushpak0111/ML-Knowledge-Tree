---
id: ordered-boosting
title: Ordered Boosting
type: technique
prerequisites: []
related:
- catboost
- target-encoding
- test-data-preprocessing
alsoRelevantTo: []
source: Day 6 lecture slides + handwritten notes
---

## Lecture intuition
Training data is shown as subset 1 for training and subset 2 for validation/loss calculation. The intention is to reduce overfitting.

## More precise explanation
> ✦ Added by AI

CatBoost's ordered approach uses permutations of training examples. For a given example, prediction-related statistics can be formed using preceding examples rather than its own target. Conceptually, if order is A, C, B, D, an ordered statistic for B uses A and C, not B's label or D. Ordered boosting similarly avoids using the current example in the model used to estimate its gradient. This is not an ordinary two-part validation split, and ordered target statistics and ordered boosting are related but distinct mechanisms.

See [[target-encoding]] and [[test-data-preprocessing]] for leakage awareness.
