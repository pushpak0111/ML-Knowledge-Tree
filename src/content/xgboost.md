---
id: xgboost
title: XGBoost (Extreme Gradient Boosting)
type: algorithm
prerequisites: []
related:
- gradient-boosting
- tree-growth-strategies
- learning-rate
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture slides + handwritten notes
---

## Lecture notes
Parallel gradient boost with optimized libraries, very high speed and performance. Handwritten example shows candidate split calculations across features being performed in parallel.

## Clarification and objective
> ✦ Added by AI: Boosting rounds generally depend on earlier rounds; parallelism accelerates computations within tree construction, not independent training of every boosting tree. XGBoost can use different growth policies, so its trees are not always balanced.

$$\mathcal{L}=\sum_i l(y_i,\hat y_i)+\sum_k\Omega(f_k)$$
The first term measures prediction loss; the second penalizes tree complexity. A second-order approximation uses gradients and Hessians to evaluate updates.

## Python
> ✦ Added by AI (illustrative; install xgboost separately)

```python
from xgboost import XGBClassifier
model = XGBClassifier(n_estimators=100, learning_rate=0.1,
    max_depth=4, subsample=0.8, colsample_bytree=0.8,
    random_state=7, n_jobs=-1)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
```
Key controls: tree count, learning rate, depth, row/column subsampling and regularization. For regression use XGBRegressor. See [[tree-growth-strategies]].

## Lecture reference
[XGBoost documentation](https://xgboost.readthedocs.io/en/stable/)
