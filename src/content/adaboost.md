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
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Adaptive Boosting builds a sequence of weak learners. Observations misclassified by an earlier learner receive increased relative importance, so later learners concentrate on difficult cases. Decision stumps (trees of depth 1) are a common starting point.

## Training intuition
Start with equally important rows. Fit a weak classifier, assess its mistakes, increase the relative weights of misclassified rows, and fit the next classifier. At inference, stronger learners contribute more to the final vote.

> ✦ Added by AI — binary derivation, numerical example and implementation.

## Binary AdaBoost mathematics
For labels $y_i\in\{-1,+1\}$ and weak classifier predictions $h_m(x_i)\in\{-1,+1\}$, initialize $w_i=1/n$.
$$e_m=\sum_i w_i\mathbf 1[y_i\ne h_m(x_i)]$$
$$a_m=\frac12\log\frac{1-e_m}{e_m}$$
$$w_i\leftarrow\frac{w_i\exp(-a_m y_i h_m(x_i))}{Z_m}$$
Here Z normalizes the weights to sum to 1. The prediction is the sign of the weighted sum $\sum_m a_m h_m(x)$. This is the classical binary exponential-loss formulation; library multiclass conventions differ.

## Worked example
Four rows initially have weight 0.25 each. A stump predicts three correctly and one incorrectly. Weighted error=0.25. Its coefficient is $0.5\ln(3)=0.5493$. Correct rows are multiplied by $e^{-0.5493}\approx0.5774$ and the incorrect row by $e^{0.5493}\approx1.732$. After normalization, each correct row has weight 1/6 and the misclassified row has weight 1/2. The next estimator therefore focuses more on that difficult observation.

```mermaid
flowchart LR
 A[Equal weights] --> B[Fit stump]
 B --> C[Compute weighted error]
 C --> D[Update sample weights]
 D --> E[Fit next learner]
 E --> F[Weighted prediction]
```

## Python classification

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import AdaBoostClassifier
from sklearn.tree import DecisionTreeClassifier
model = AdaBoostClassifier(estimator=DecisionTreeClassifier(max_depth=1), n_estimators=80, learning_rate=0.5, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))
```

## Regression
AdaBoostRegressor uses a different error weighting procedure (AdaBoost.R2) and combines predictions using a weighted median. It does not directly use the binary class formula above.

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from sklearn.ensemble import AdaBoostRegressor
from sklearn.tree import DecisionTreeRegressor
model = AdaBoostRegressor(estimator=DecisionTreeRegressor(max_depth=3), n_estimators=50, learning_rate=0.5, random_state=42)
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred))
print("R2:", r2_score(y_test, pred))
```

## Parameters and limitations
`n_estimators` limits rounds; `learning_rate` controls the contribution; `estimator` chooses the base learner. Outliers and incorrect labels can attract excessive weight. Compare validation results with [[gradient-boosting]] and [[random-forest]].

## Interview questions
**Why adaptive?** Sample importance changes with errors. **What is a decision stump?** A tree with one split. **Why can noise hurt?** Difficult mislabeled rows can receive increased importance.

## References
- Day 6 slide 16 and handwritten notes.
- [AdaBoostClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.AdaBoostClassifier.html)
- [AdaBoostRegressor API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.AdaBoostRegressor.html)
