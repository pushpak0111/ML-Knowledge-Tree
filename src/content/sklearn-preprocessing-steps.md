---
id: sklearn-preprocessing-steps
title: "4 Steps of Any Preprocessing (scikit-learn)"
type: technique
prerequisites: []
related: ["sklearn-workflow", "standard-scaler", "pca"]
alsoRelevantTo: []
source: Day 3 handwritten notes
---

**4 steps of any preprocessing** (from your handwritten notes). Example: standard scaler / PCA.

1. **Import**
2. **Initialize**
3. **fit()**
4. **transform()**

```python
from sklearn.preprocessing import StandardScaler   # 1. import
sc = StandardScaler()                              # 2. initialize
sc.fit(X_train)                                    # 3. fit() : learn mean and std_dev
X_train_std = sc.transform(X_train)                # 4. transform()
X_test_std  = sc.transform(X_test)                 #    the same learned values on test data
```
The same pattern works for `PCA`:
```python
from sklearn.decomposition import PCA
pca = PCA(n_components=0.95, random_state=7)
pca.fit(X_train_std)
X_train_pca = pca.transform(X_train_std)
```
Models use `fit()` and `predict()` instead: [[sklearn-workflow]]. Scalers: [[standard-scaler]]. Components: [[pca]].
