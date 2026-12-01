---
id: boosting
title: Boosting
type: category
prerequisites:
- ensemble-learning
related:
- adaboost
- gradient-boosting
- xgboost
- catboost
- lightgbm
- learning-rate
alsoRelevantTo:
- classification
- regression
source: Day 6 lecture slides + handwritten notes
---

## Definition
Boost a small / weak model iteratively to perform better; aggregate all models created in iterations. Each iteration tries to minimize total error or loss (slide 15).

## Working from handwritten notes
Train M1 on D; use its errors to influence M2; repeat for M3 through Mn; aggregate predictions. The handwritten diagram shows successive vertical/horizontal decision boundaries for black and blue points, with the combined boundary better approximating the classes than any individual boundary.

```mermaid
flowchart LR
 D[Training data] --> M1[Model 1]
 M1 --> E1[Errors or loss]
 E1 --> M2[Model 2]
 M2 --> E2[Updated errors or loss]
 E2 --> M3[Model 3]
 M1 --> A[Aggregate]
 M2 --> A
 M3 --> A
 A --> P[Prediction]
```
> ✦ Added by AI (flowchart based on Boosting.png and handwritten notes)

## Weight update from notes
$$w_{new}=w_{old}-lr\times err$$
$$w_{new}=w_{old}-\alpha\frac{\partial L}{\partial w}$$
Here alpha is learning rate; gradient is derivative of loss/error.

> ✦ Added by AI: The second equation is a generic [[gradient-descent]] parameter update, not a universal boosting update. AdaBoost adjusts sample weights; gradient boosting fits new learners to negative loss gradients in prediction space. See [[gradient-boosting]] and [[adaboost]].

## Key points
- Repeated iterative training aims to reduce bias; aggregation may help variance.
- Higher learning rate makes larger updates. Learning rate and number of estimators require careful tuning.
- Used for binary / multiclass classification and regression.
- Ordinary boosting is sequential; optimized packages accelerate internal calculations.

> ✦ Added by AI: Higher learning rate does not guarantee higher performance; it can overshoot or overfit. Trees are common base learners, not mandatory for every boosting algorithm.

## Models
[[adaboost]], [[gradient-boosting]], [[xgboost]], [[catboost]], [[lightgbm]]. Compare [[tree-growth-strategies]] and [[bagging]].
