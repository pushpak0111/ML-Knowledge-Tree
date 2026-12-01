---
id: ensemble-learning
title: Ensemble Learning
type: concept
prerequisites: []
related:
- bagging
- boosting
- stacking
- decision-tree
- overfitting
alsoRelevantTo:
- classification
- regression
source: Day 5 slides + Day 6 lecture slides and handwritten notes
---

## Definition
Combines multiple models together to build a strong model. Used for binary classification, multi-class classification and regression. The lecture also mentions unsupervised ensembles such as Isolation Forest.

## Connection to Day 5
Your Day 5 slides introduced [[random-forest]] under bagging and [[xgboost]], [[catboost]] and [[lightgbm]] under boosting. Ensemble learning addresses a single decision tree’s tendency to overfit ([[overfitting]], [[dt-advantages-disadvantages]]).

> ✦ Added by AI: Ensembles can reduce overfitting, but do not guarantee it.

## Intuition
- How to train multiple algorithms on the same data? [[bagging]] and [[boosting]].
- How to use the output of one ML algorithm in another model? [[stacking]].
- Flood prediction: first predict water in the river and rainfall amount; use both predictions to predict flood conditions.

## Types
```mermaid
flowchart TD
 E[Ensemble Learning] --> B[Bagging]
 E --> G[Boosting]
 E --> S[Stacking]
 B --> R[Random Forest]
 G --> A[AdaBoost]
 G --> X[XGBoost]
 G --> C[CatBoost]
 G --> L[LightGBM]
```
> ✦ Added by AI (diagram based on lecture slides 2–3 and 10–16)

| Method | Training idea | Output |
|---|---|---|
| [[bagging]] | Different sampled datasets; independent estimators | Aggregate predictions |
| [[boosting]] | Sequentially improve earlier predictions | Combine successive weak learners |
| [[stacking]] | Model predictions become inputs to another model | Final model prediction |

> ✦ Added by AI: Bagging primarily reduces variance; boosting often reduces bias and may also affect variance. Neither guarantees improved performance. See [[bias-and-variance]].

## Explore
[[random-forest]], [[adaboost]], [[gradient-boosting]], [[xgboost]], [[catboost]], [[lightgbm]], [[ensemble-aggregation]]. Evaluate using [[classification-evaluation]] or [[regression-evaluation]].
