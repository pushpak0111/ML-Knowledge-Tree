---
id: gradient-boosting
title: Gradient Boosting
type: algorithm
prerequisites: []
related:
- boosting
- learning-rate
- gradient-descent
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Gradient Boosting creates an additive model by fitting successive weak learners to the negative gradient of a loss function with respect to the current predictions. For squared-error regression, negative gradients are residuals.

> ✦ Added by AI — detailed mathematical development, examples and code extending the lecture's gradient boosting discussion.

## Mathematics
Start with a constant minimizing the loss:
$$F_0=\arg\min_c\sum_i L(y_i,c).$$
At round m calculate pseudo-residuals:
$$r_{im}=-\left.\frac{\partial L(y_i,F)}{\partial F}\right|_{F=F_{m-1}(x_i)}.$$
Fit a weak learner to these quantities, choose its leaf corrections as appropriate for the loss, and update
$$F_m(x)=F_{m-1}(x)+\eta h_m(x).$$
With $L=\tfrac12(y-F)^2$, the negative gradient is y-F. For binary log loss, the derivative with respect to the logit gives negative gradient y-p, where p is the sigmoid probability. See [[log-loss]] and [[sigmoid-function]].

## Worked example by hand
Three regression targets are 10, 20, 30. Initial constant is 20. Residuals are -10, 0, 10. Suppose a stump splits the first row from the other two. Its fitted residual predictions are -10, 5, 5. With eta=0.5:

| Row | Target | Initial | Correction | New prediction | New residual |
|---|---:|---:|---:|---:|---:|
| 1 | 10 | 20 | -10 | 15 | -5 |
| 2 | 20 | 20 | 5 | 22.5 | -2.5 |
| 3 | 30 | 20 | 5 | 22.5 | 7.5 |

Initial sum of squared errors is 200; after the first update it is 87.5. The next learner fits the new residuals, not the original target again.

```mermaid
flowchart TD
 A[Initialize prediction] --> B[Compute negative gradients]
 B --> C[Fit correction tree]
 C --> D[Scale and add correction]
 D --> E{More rounds?}
 E -- Yes --> B
 E -- No --> F[Final ensemble]
```

## Python regression

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from sklearn.ensemble import GradientBoostingRegressor
model = GradientBoostingRegressor(n_estimators=150, learning_rate=0.05, max_depth=2, random_state=42)
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred))
print("R2:", r2_score(y_test, pred))
```

## Python classification

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import GradientBoostingClassifier
model = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=2, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))
```

## Tuning and trade-offs
`n_estimators` and [[learning-rate]] work together. `max_depth` limits interactions; `subsample` below one introduces randomness. `n_iter_no_change` can stop based on validation performance. Standard boosting rounds are sequential. Histogram-based methods can accelerate split finding. Compare [[xgboost]], [[catboost]] and [[lightgbm]].

## Interview questions
**Residual vs negative gradient?** Equal for half squared error, not every loss. **Difference from AdaBoost?** Gradient boosting fits loss-reduction directions, while AdaBoost changes sample importance. **Why shrinkage?** It limits the contribution of each new learner.

## References
- Day 6 boosting slides and handwritten gradient formula.
- [GradientBoostingRegressor API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingRegressor.html)
- [GradientBoostingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingClassifier.html)
