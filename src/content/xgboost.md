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
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
XGBoost (Extreme Gradient Boosting) is an optimized boosting library commonly used for structured data. Its tree booster builds a regularized additive ensemble. The lecture emphasizes high speed and parallel computation.

> ✦ Added by AI — objective derivation, numerical example, parameters and code.

## How it works
1. Start with baseline predictions.
2. Compute first and second derivatives of the objective for each observation.
3. Search for useful splits using gradient statistics.
4. Assign regularized leaf scores and add the scaled tree to the ensemble.
5. Repeat until the selected number of rounds or early stopping.

## Objective and mathematics
For tree t with T leaves and leaf weights w, a simplified regularized objective is
$$\mathcal L=\sum_i l(y_i,\hat y_i)+\sum_t\Omega(f_t),\quad\Omega(f)=\gamma T+\frac\lambda2\sum_j w_j^2.$$
A second-order approximation uses gradient g and Hessian h. Let G and H be sums of those values in a leaf. With L2 regularization only, the optimal leaf value is
$$w^*=-\frac{G}{H+\lambda}.$$
Candidate split gain is
$$\frac12\left[\frac{G_L^2}{H_L+\lambda}+\frac{G_R^2}{H_R+\lambda}-\frac{(G_L+G_R)^2}{H_L+H_R+\lambda}\right]-\gamma.$$
For G_L=-4, H_L=2, G_R=2, H_R=2, lambda=1 and gamma=0.1, gain is approximately 2.8333. A positive gain indicates a useful candidate under this simplified objective. Learning rate scales the chosen correction.

## Speed and tree growth
Histogram-based split finding groups continuous values into bins; split calculations can use parallel workers. Successive boosting rounds generally remain dependent. XGBoost supports depth-wise growth and loss-guided growth; it does not require perfectly balanced trees. See [[tree-growth-strategies]].

## Install and run
`pip install xgboost`

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from xgboost import XGBClassifier
model = XGBClassifier(n_estimators=150, learning_rate=0.05, max_depth=4, subsample=0.8, colsample_bytree=0.8, reg_lambda=1.0, tree_method="hist", eval_metric="logloss", random_state=42, n_jobs=2)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))
```

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from xgboost import XGBRegressor
model = XGBRegressor(n_estimators=150, learning_rate=0.05, max_depth=3, objective="reg:squarederror", tree_method="hist", random_state=42, n_jobs=2)
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred))
print("R2:", r2_score(y_test, pred))
```

## Parameters
| Parameter | Purpose |
|---|---|
| n_estimators | Boosting rounds in typical use |
| learning_rate | Shrinkage |
| max_depth | Tree depth limit |
| min_child_weight | Minimum child Hessian weight |
| gamma | Minimum loss reduction for a split |
| subsample | Row sampling fraction |
| colsample_bytree | Feature sampling fraction |
| reg_alpha / reg_lambda | L1 / L2 regularization |

## Advantages and limitations
Strong tabular baseline, flexible objectives and optimized training. Still requires validation; deep trees and extensive tuning can increase compute and overfitting. Raw string features need appropriate handling; native categorical support requires compatible data types and settings. Compare against [[random-forest]] and [[lightgbm]].

## Interview questions
**Why second derivatives?** They provide local curvature for split and leaf calculations. **Are boosting rounds fully parallel?** Generally no. **What does gamma do?** Penalizes additional splits.

## References
- Day 6 slide 16 and XGBoost sketch.
- [XGBoost boosted trees tutorial](https://xgboost.readthedocs.io/en/stable/tutorials/model.html)
- [XGBoost parameters](https://xgboost.readthedocs.io/en/stable/parameter.html)
