---
id: kernel-pca
title: "Kernel PCA"
type: algorithm
prerequisites: []
related: ["kernel-trick", "kernel-functions", "pca"]
alsoRelevantTo: []
source: Day 2 notes
---

## Definition
Kernel PCA is a powerful extension of [[pca]] that allows **non-linear** dimensionality reduction.

## Steps
1. Calculate the **kernel matrix** for all the points in the dataset ([[kernel-trick]], [[kernel-functions]]).
2. **Center (normalize)** the kernel matrix.
3. Calculate the eigenvectors and eigenvalues.
4. Order the eigenvectors (principal components) by the amount of variance they explain.

**Settings:** select **rbf** as the kernel and set the number of components to **None** to get the maximum possible components.

> ✦ Added by AI (code; your notes give only the settings)
```python
from sklearn.decomposition import KernelPCA
kpca = KernelPCA(n_components=None, kernel="rbf", random_state=7)
X_train_kpca = kpca.fit_transform(X_train)
```

## Advantage
Good for dimensionality reduction on **non-linear** data.

## Limitations
- On big data with a lot of samples, the computational cost is very high.
- Parameters like gamma or d (degree) require careful tuning.

## From your handwritten notes
Kernel PCA is used for **non-linear dimensionality reduction**. It works on the **similarity between the points** ([[kernel-trick]]), while [[pca]] only extracts linear relationships.
