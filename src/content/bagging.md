---
id: bagging
title: Bagging (Bootstrap Aggregation)
type: category
prerequisites:
- ensemble-learning
related:
- bootstrapping
- ensemble-aggregation
- random-forest
- voting-ensemble
alsoRelevantTo:
- classification
- regression
source: Day 6 lecture slides + handwritten notes
---

## Definition
Bagging = Bootstrap Aggregation. Create n new datasets, train n models, then combine their outputs (slides 5–10).

## Three steps
1. [[bootstrapping]]: create different datasets by random sampling of rows.
2. Model training: train n estimators on the sampled datasets. Your lecture gives three decision trees or a Naive Bayes, SVM and KNN ensemble as examples.
3. [[ensemble-aggregation]]: simple voting, weighted voting or averaging.

```mermaid
flowchart LR
 D[Training data] --> D1[Sample 1]
 D --> D2[Sample 2]
 D --> D3[Sample n]
 D1 --> M1[Model 1]
 D2 --> M2[Model 2]
 D3 --> M3[Model n]
 M1 --> A[Aggregation]
 M2 --> A
 M3 --> A
 A --> P[Prediction]
```
> ✦ Added by AI (redrawn from slide 6 and handwritten bagging diagram)

## Models from the lecture
- BaggingClassifier / BaggingRegressor: use a given base algorithm.
- VotingClassifier / VotingRegressor: combine a list of algorithms.
- [[random-forest]]: decision trees with added feature randomness.

> ✦ Added by AI: Standard scikit-learn BaggingClassifier clones one estimator type. A VotingClassifier combines different estimator types but does not automatically bootstrap their training data. Independent bagging estimators can be trained in parallel. See [[voting-ensemble]].

## Python
> ✦ Added by AI (illustrative implementation; not a supplied notebook)

```python
from sklearn.ensemble import BaggingClassifier
from sklearn.tree import DecisionTreeClassifier
model = BaggingClassifier(estimator=DecisionTreeClassifier(),
                          n_estimators=10, max_samples=0.8,
                          bootstrap=True, random_state=7, n_jobs=-1)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
```
