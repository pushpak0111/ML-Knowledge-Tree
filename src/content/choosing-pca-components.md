---
id: choosing-pca-components
title: "Choosing the Number of PCA Components"
type: technique
prerequisites: []
related: ["pca", "feature-scaling"]
alsoRelevantTo: []
source: Day 2 notes
---

## Step 1: analyse all components
```python
pca = PCA(random_state=7)
pca.fit(X_train)
pca.explained_variance_ratio_.round(3)
len(pca.explained_variance_ratio_)
```

## Step 2: select important components automatically
```python
pca = PCA(n_components=0.95, random_state=7)
pca.fit(X_train)
len(pca.explained_variance_ratio_)      # how many components were kept

X_train_pca = pca.transform(X_train)
X_test_pca  = pca.transform(X_test)
```
> ✦ Added by AI: `n_components=0.95` keeps just enough components to explain 95% of the variance.

## Your experiment
You ran PCA on both `df_ohe` (not scaled) and `df_ohe_std` (standardized). Since [[pca]] assumes standardized data, compare the two results. Scaling: [[feature-scaling]].
