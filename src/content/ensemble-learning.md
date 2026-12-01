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
source: Day 5–6 lecture and handwritten notes; expanded study explanations
---

## Definition
Ensemble learning combines multiple models to produce one final prediction. Each individual model is an **estimator** or base learner. Used for binary classification, multiclass classification and regression. Some unsupervised algorithms also use ensembles, such as Isolation Forest.

A single [[decision-tree]] can learn training-specific patterns and suffer from [[overfitting]]. Random Forest combines trees; XGBoost, CatBoost and LightGBM improve a collection of learners iteratively.

## Intuition
Imagine three doctors independently examining a patient. One may miss a symptom, another may notice it. Combining their evidence can improve the decision, provided their mistakes are not identical. Similarly, a group of models can be stronger than any individual model.

## Types of ensemble learning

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

| Method | Training | Combination | Main purpose |
|---|---|---|---|
| [[bagging]] | Independent sampled datasets | Voting or mean | Reduce variance |
| [[boosting]] | Sequential improvements | Additive or weighted predictions | Improve weak learners |
| [[stacking]] | Several base models, then meta-model | Learned combination | Exploit complementary predictions |
| [[voting-ensemble]] | Independent models on supplied data | Fixed voting or mean | Simple heterogeneous ensemble |

## Real-world example: flood prediction
Predict river water level and rainfall independently. Feed both predicted quantities into a flood-risk model. For instance, predicted rainfall 120 mm and water level 5.8 m can become two inputs to a classifier predicting flood risk. This is a multistage prediction system; standard stacking trains a meta-model on out-of-fold base predictions for the same target.

> ✦ Added by AI — expanded mathematical intuition, examples and implementation guidance below.

## Why multiple models can help
For regression, a simple ensemble is
$$\hat y=\frac{1}{M}\sum_{m=1}^{M} f_m(x).$$
For predictions 100, 110 and 90, the ensemble gives 100. Errors can cancel when models disagree. If all models make the same systematic mistake, averaging cannot fix it. See [[bias-and-variance]] and [[ensemble-aggregation]].

## How to build an ensemble
1. Define the target and metric (see [[classification-evaluation]] or [[regression-evaluation]]).
2. Split data before fitting transformations.
3. Establish a single-model baseline.
4. Choose an ensemble suited to the data and error pattern.
5. Tune on validation folds, then evaluate on untouched test data.
6. Compare accuracy, memory, latency and interpretability, not only training score.

## Practical model selection
- Random Forest: useful tabular baseline, limited tuning and parallel trees.
- Gradient boosting: useful when prediction quality matters and tuning is feasible.
- CatBoost: useful when categorical columns are important.
- Voting: when several different models already give useful predictions.
- Stacking: when enough data and compute exist to train a reliable meta-model.

## Advantages and limitations
Ensembles can improve stability and predictive quality. They also increase memory and inference cost and may be harder to interpret. They cannot repair leakage, bad labels or distribution shift automatically.

## Interview questions
**Why does diversity matter?** Correlated errors are harder to cancel. **Is an ensemble always better?** No; validate against a baseline. **Can regression use ensembles?** Yes, predictions may be averaged or combined by another model.

## References
- Day 5–6 lecture slides and handwritten notes.
- [scikit-learn ensemble API](https://scikit-learn.org/stable/api/sklearn.ensemble.html)
