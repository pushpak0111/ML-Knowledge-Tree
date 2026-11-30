---
id: feature-selection
title: "Feature Selection / Feature Reduction"
type: category
prerequisites: []
related: ["pca", "curse-of-dimensionality", "dimensionality-reduction", "select-from-model", "rfe", "regularization-feature-selection", "bank-churners-feature-selection"]
alsoRelevantTo: []
source: Day 3 handwritten notes
---

This is the "Feature selection" step of the [[ml-model-building-flow]].

From your handwritten notes: we **select the important features from the given data**. Real data may have a high number of dimensions, so we extract the important features to **reduce the computation cost and increase performance**. This fixes the [[curse-of-dimensionality]].

## Ways of doing feature selection
We can do feature selection using **supervised learning** or **unsupervised learning**.

1. **Unsupervised learning → feature selection:** [[pca]]

> PCA **does not select the column**, it selects the **component**. In other words it combines columns into new components.

## From your Day 4 slides and notes
- Select the **best or relevant features / columns** from the data. Every problem / target may have different relevant features.
- It becomes an **important task for high dimensional data**, when the number of columns is very high.
- Features affect the model: **better features improve performance**, **irrelevant features increase complexity and computational cost.**

## Feature selection methods
**Unsupervised**
- [[pca]] (Principal Component Analysis), [[kernel-pca]]
- ICA (Independent Component Analysis) and the Boruta algorithm (named in your slides only)

**Supervised**
- **Model based:** [[select-from-model]] and [[rfe]] (Recursive Feature Elimination)
- **Regularization based:** [[regularization-feature-selection]] (L1 and L2 penalty)

PCA advantages: unsupervised way of feature reduction. Disadvantages: addresses **only linear** relationships, and selecting only a few components may lead to **information loss.**
