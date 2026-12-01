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
source: Day 6 lecture slides + handwritten notes
---

## Lecture connection
The slides discuss ordinary gradient boosting as sequential and optimized variants as faster.

## Mathematical explanation
> ✦ Added by AI (additional explanation and worked example)

Start with constant prediction $F_0$. At iteration m calculate pseudo-residuals:
$$r_{im}=-\left.\frac{\partial L(y_i,F(x_i))}{\partial F(x_i)}\right|_{F=F_{m-1}}$$
Fit a weak learner to these values and update predictions (simplified):
$$F_m(x)=F_{m-1}(x)+\eta h_m(x)$$
For half squared-error loss the pseudo-residual is $y-F(x)$.

Example: targets [10, 20, 30], initial mean 20, residuals [-10, 0, 10]. If a tree fits those residuals exactly and eta=0.1, new predictions are [19,20,21]. Subsequent trees correct remaining errors.

```python
from sklearn.ensemble import GradientBoostingClassifier
model = GradientBoostingClassifier(n_estimators=100,
    learning_rate=0.1, max_depth=3, random_state=7)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
```
Use GradientBoostingRegressor for regression. Compare [[adaboost]], [[xgboost]], [[catboost]], [[lightgbm]].
