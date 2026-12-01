---
id: bias-and-variance
title: Bias and Variance
type: concept
prerequisites: []
related:
- bagging
- boosting
- overfitting
alsoRelevantTo: []
source: Day 6 lecture slides + handwritten notes
---

## Lecture connection
Repeated boosting aims to reduce bias; randomization and aggregation in bagging aim to reduce variance.

## Intuition
> ✦ Added by AI

High bias: model is too simple and misses patterns (underfitting). High variance: model changes greatly with training samples and may overfit. For squared-error prediction, expected error decomposes into squared bias, variance and irreducible noise under the usual assumptions.

$$\mathrm{Expected\ error}=\mathrm{Bias}^2+\mathrm{Variance}+\mathrm{Noise}$$

| Situation | Training error | Validation error |
|---|---|---|
| Underfitting | High | High |
| Overfitting | Low | High |
| Good generalization | Low | Comparably low |

These are diagnostic patterns, not guarantees. Compare [[bagging]], [[boosting]] and [[overfitting]].
