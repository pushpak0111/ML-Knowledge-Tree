---
id: pca
title: "PCA (Principal Component Analysis)"
type: algorithm
prerequisites: []
related: ["kernel-pca", "choosing-pca-components", "feature-scaling", "eda", "feature-selection"]
alsoRelevantTo: []
source: Day 2 notes
---

## Definition
- It is an **unsupervised learning** algorithm.
- It extracts **linear components** from the given data.
- Every component is a **linear combination of all columns** in the input data.
- It **assumes the data is standardized** before extracting components ([[feature-scaling]]).

## Objective
The primary objective is **variance maximization**. Principal components are ordered by the amount of variance they explain.

- The **eigenvectors** are sorted in descending order of their **eigenvalues**. The eigenvector with the largest eigenvalue becomes **PC1**, the next **PC2**, and so on.
- **PC1** captures the maximum possible variance: the direction with the most spread, the "longest" dimension of your data cloud.
- **PC2** captures the next highest variance, subject to being **orthogonal (uncorrelated)** to PC1.
- **PC3, PC4, …**: each explains the maximum remaining variance while being orthogonal to all earlier PCs.
- The principal components themselves are the **eigenvectors**.

$$\text{explained variance ratio of PC}_i = \frac{\lambda_i}{\sum_j \lambda_j}$$
> ✦ Added by AI (formula; your notes describe it in words, and `explained_variance_ratio_` in your notebook returns it)

![PCA of a 2D Gaussian scatter](https://commons.wikimedia.org/wiki/Special:FilePath/GaussianScatterPCA.svg)
*PCA finds the directions along which the data spreads the most. Image: Wikimedia Commons.*

## Applications
- Dimensionality reduction
- Data visualization by projections

## Limitation
PCA only extracts the **linear** relationship between columns. For non-linear data see [[kernel-pca]].

## Code from your notebook
```python
from sklearn.decomposition import PCA
pca = PCA(random_state=7)          # find all components for analysis
pca.fit(X_train)
pca.explained_variance_ratio_.round(3)
```
How many components to keep: [[choosing-pca-components]]. Used in step 12 of [[eda]] and in [[ev-charging-case-study]].

## From your handwritten notes
- PCA = **feature selection or feature reduction**, an application of unsupervised learning. See [[feature-selection]] and [[curse-of-dimensionality]].
- **The maximum number of components depends on the number of rows and columns:** at most the smaller of the two, min(rows, columns).
- **PCA does not select the column, it selects the component.**
- **PCA only extracts linear relationships** between the data.
- **PCA → unsupervised, LDA → supervised** (LDA = Linear Discriminant Analysis).
- Steps in code: [[sklearn-preprocessing-steps]].
