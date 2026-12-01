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
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
LightGBM (Light Gradient Boosting Machine) is an efficient gradient boosting library. The lecture highlights low memory use, high speed and leaf-wise tree growth, which can create uneven tree depths.

> ✦ Added by AI — split example, parameters, visualizations and implementation.

## Histogram-based training
Numerical feature values are grouped into bins, allowing the algorithm to accumulate statistics for candidate splits instead of examining every individual value. This can reduce memory and computation. Leaf-wise growth chooses the available leaf with the greatest improvement in the objective, rather than expanding every leaf at the same depth.

## Worked split example
Suppose a tree has two leaves. Splitting leaf A reduces loss by 12 units; splitting leaf B reduces loss by 4 units. LightGBM chooses A first. If one child of A then has gain 9, it may choose that child before B. Thus one branch can grow deeper than another.

```mermaid
flowchart TD
 R[Root] --> A[Leaf A gain 12]
 R --> B[Leaf B gain 4]
 A --> C[Child gain 9]
 A --> D[Child gain 2]
 C --> E[Leaf]
 C --> F[Leaf]
```

## Python classification
`pip install lightgbm`

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from lightgbm import LGBMClassifier
model = LGBMClassifier(n_estimators=150, learning_rate=0.05, num_leaves=15, max_depth=5, min_child_samples=20, random_state=42, verbosity=-1, n_jobs=2)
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
from lightgbm import LGBMRegressor
model = LGBMRegressor(n_estimators=150, learning_rate=0.05, num_leaves=15, max_depth=5, random_state=42, verbosity=-1, n_jobs=2)
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred))
print("R2:", r2_score(y_test, pred))
```

## Parameters
| Parameter | Meaning |
|---|---|
| num_leaves | Maximum leaves in each tree |
| max_depth | Depth constraint (-1 means no explicit limit) |
| min_child_samples | Minimum observations per leaf (approximate constraint) |
| learning_rate | Contribution per boosting round |
| n_estimators | Number of boosting rounds |
| max_bin | Maximum histogram bins |
| colsample_bytree | Feature sampling fraction |
| reg_alpha / reg_lambda | Regularization |

For max_depth=4, a full binary tree has at most 16 leaves; a lower num_leaves may regularize leaf-wise growth. Small datasets can overfit with large leaves/depth budgets; LightGBM is not categorically unsuitable for small datasets.

## Advantages and limitations
Efficient training on suitable large datasets and flexible tree growth. Overfitting and small leaf sizes require attention. Performance depends on data, hardware and settings; compare using the same split and metrics. Categorical features need compatible representation and configuration. See [[tree-growth-strategies]] and [[overfitting]].

## Interview questions
**Leaf-wise vs level-wise?** Best available leaf vs depth-based growth. **Why fast?** Histogram statistics and optimized computation. **How to reduce overfitting?** Limit leaves, depth and increase minimum leaf sample size.

## References
- Day 6 slide 16 and handwritten LightGBM comparison.
- [LightGBM features](https://lightgbm.readthedocs.io/en/stable/Features.html)
- [LightGBM parameters](https://lightgbm.readthedocs.io/en/stable/Parameters.html)
