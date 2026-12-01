---
id: learning-rate
title: Learning Rate
type: concept
prerequisites: []
related:
- gradient-descent
- gradient-boosting
- boosting
alsoRelevantTo: []
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Learning rate controls the magnitude of an update. It is often written alpha in [[gradient-descent]] or eta in [[gradient-boosting]]. A larger value makes a larger change per iteration.

## Mathematical meaning
$$w_{new}=w_{old}-\alpha\nabla L(w)$$
$$F_m=F_{m-1}+\eta h_m$$
The first equation updates parameters. The second scales a new boosting learner's contribution. These are related ideas but not identical algorithms.

> ✦ Added by AI — numerical demonstration and tuning guidance.

## Worked example
For old weight 4 and gradient 2, compare:
| Learning rate | New weight |
|---:|---:|
| 0.01 | 3.98 |
| 0.1 | 3.8 |
| 1.0 | 2.0 |

For $L(w)=(w-3)^2$, starting at 4, rate 1.0 moves to 2 and then back to 4: loss does not improve. Rate 0.1 approaches 3 gradually. Rate greater than 1 causes divergence for this particular objective. Thus higher learning rate is not necessarily better.

## Boosting trade-off
For a fixed residual correction of 10, eta=0.05 contributes 0.5; eta=0.2 contributes 2. Smaller contributions often require more estimators. Tune both settings jointly, along with tree depth and regularization.

## Python comparison

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.model_selection import cross_val_score
for rate, n in [(0.03,200), (0.1,100), (0.3,50)]:
    model = GradientBoostingRegressor(learning_rate=rate,
              n_estimators=n,max_depth=2,random_state=42)
    scores = cross_val_score(model,X_train,y_train,cv=5,
                             scoring='neg_mean_absolute_error')
    print(rate,n,-scores.mean())
```

## Interview questions
**Is learning rate learned automatically?** Usually a user-chosen hyperparameter or schedule. **What is shrinkage?** Scaling a new learner's contribution. **How to choose it?** Compare validation performance and use early stopping where supported.

## References
- Day 6 handwritten notes and slide 15.
- [GradientBoostingRegressor API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingRegressor.html)
