---
id: catboost
title: CatBoost (Categorical Gradient Boosting)
type: algorithm
prerequisites: []
related:
- ordered-boosting
- tree-growth-strategies
- encoding-categorical-features
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture slides + handwritten notes
---

## Lecture notes
Works with string, text and numeric data; almost no preprocessing required in the lecture example. Uses balanced trees for better performance. Ordered boosting is illustrated as training on one subset and using remaining data for loss calculation.

## Technical clarification
> ✦ Added by AI: CatBoost can handle designated categorical and text features, but still requires appropriate feature declarations, data types and cleaning. Its common default symmetric trees use the same split at every node of a given depth. Ordered boosting uses permutation-based preceding examples to reduce prediction shift; it is not simply a fixed two-way train/validation split. See [[ordered-boosting]].

## Python
> ✦ Added by AI (illustrative; install catboost separately; X is a pandas DataFrame with a categorical column named city)

```python
from catboost import CatBoostClassifier
model = CatBoostClassifier(iterations=100, depth=6,
    learning_rate=0.1, random_seed=7, verbose=False)
model.fit(X_train, y_train, cat_features=['city'])
y_pred = model.predict(X_test)
```
Use CatBoostRegressor for regression. Compare [[encoding-categorical-features]], [[tree-growth-strategies]] and [[lightgbm]].

## Lecture reference
[CatBoost](https://catboost.ai/)
