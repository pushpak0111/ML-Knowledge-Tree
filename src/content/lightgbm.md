---
id: lightgbm
title: LightGBM (Light Gradient Boosting Machine)
type: algorithm
prerequisites: []
related:
- tree-growth-strategies
- gradient-boosting
- overfitting
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture slides + handwritten notes
---

## Lecture notes
Fast and requires less memory. Creates potentially imbalanced trees using leaf-based splitting instead of level-wise splitting. Selects the best leaf giving minimum cost. May not be preferred for small datasets because deep imbalanced trees can overfit.

## Clarification
> ✦ Added by AI: Leaf-wise growth selects the leaf with greatest loss reduction (split gain), not necessarily the lowest absolute loss. Small datasets can still work with appropriate regularization, such as limits on leaves, depth and minimum samples per leaf.

## Python
> ✦ Added by AI (illustrative; install lightgbm separately)

```python
from lightgbm import LGBMClassifier
model = LGBMClassifier(n_estimators=100, learning_rate=0.05,
    num_leaves=15, max_depth=5, min_child_samples=20,
    random_state=7, n_jobs=-1)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
```
Use LGBMRegressor for regression. Compare [[catboost]], [[xgboost]], [[tree-growth-strategies]].

## Lecture reference
[LightGBM documentation](https://lightgbm.readthedocs.io/en/stable/)
