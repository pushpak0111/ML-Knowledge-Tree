---
id: ensemble-aggregation
title: Ensemble Aggregation and Voting
type: technique
prerequisites: []
related:
- bagging
- random-forest
- voting-ensemble
alsoRelevantTo:
- classification
- regression
source: Day 6 lecture slides + handwritten notes
---

## Classification
Hard voting: each estimator predicts a class; use the mode (majority/plurality vote). Soft voting: each estimator predicts class probabilities; select the class with the highest mean probability.

## Regression
Use the mean of model predictions. Weighted aggregation uses a weighted average (slide 9).

## Formulas and worked examples
> ✦ Added by AI (formulas and examples)

Hard voting: $\hat y=\arg\max_c\sum_{m=1}^M\mathbf{1}(\hat y_m=c)$.
For predictions A, B, A, output A.

Soft voting: $\hat y=\arg\max_c\frac{1}{M}\sum_m p_m(c)$.

| Model | P(A) | P(B) |
|---|---:|---:|
| M1 | 0.51 | 0.49 |
| M2 | 0.51 | 0.49 |
| M3 | 0.01 | 0.99 |
| Mean | 0.3433 | 0.6567 |

Hard vote gives A; soft vote gives B.

Regression: predictions 100, 120, 140 give 120. Weighted predictions with weights 1, 2, 3 give $(100+240+420)/6=126.67$.

$$\hat y=\frac{\sum_m w_m\hat y_m}{\sum_m w_m}$$

Soft voting requires comparable class probabilities; calibration can matter. In [[random-forest]], classifier probabilities are averaged across trees.
