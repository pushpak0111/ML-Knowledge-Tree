---
id: adaboost
title: AdaBoost (Adaptive Boosting)
type: algorithm
prerequisites: []
related:
- boosting
- learning-rate
- decision-tree
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture slides + handwritten notes
---

## Lecture notes
Scikit-learn based boosting model. Each iteration updates weights; lecture describes exponential loss and sensitivity to outliers.

## How it works
> ✦ Added by AI (binary discrete AdaBoost illustration)

Start with equal sample weights. Fit a weak classifier (often a decision stump). Compute weighted error $\epsilon_m=\sum_i w_i\mathbf{1}(y_i\ne h_m(x_i))$ for normalized weights. For labels -1 and +1:

$$a_m=\tfrac12\log\frac{1-\epsilon_m}{\epsilon_m}$$
$$w_i\leftarrow w_i\exp(-a_m y_i h_m(x_i))$$

Normalize weights, repeat, and predict using the sign of $\sum_m a_m h_m(x)$. This is a textbook binary variant; multiclass SAMME and AdaBoost regression use different updates.

If four equal-weight samples have one error, epsilon=0.25, a=0.5493. After normalization the mistaken sample gets weight 0.5 and the others about 0.1667 each.

```python
from sklearn.ensemble import AdaBoostClassifier
from sklearn.tree import DecisionTreeClassifier
model = AdaBoostClassifier(estimator=DecisionTreeClassifier(max_depth=1),
    n_estimators=50, learning_rate=0.5, random_state=7)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
```
Outliers and mislabeled points may repeatedly receive high weight. Compare [[gradient-boosting]].
