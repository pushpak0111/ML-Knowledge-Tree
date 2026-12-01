---
id: voting-ensemble
title: Voting Classifier and Regressor
type: algorithm
prerequisites: []
related:
- ensemble-aggregation
- naive-bayes
- svm
- knn
alsoRelevantTo:
- classification
- regression
source: Day 6 lecture slides + handwritten notes
---

## Lecture idea
VotingClassifier / Regressor combines a list of algorithms; the slides give Naive Bayes, SVM and KNN as a possible ensemble.

## Implementation clarification
> ✦ Added by AI: Voting is aggregation, not necessarily bagging. A standard VotingClassifier fits each estimator on the same supplied data. It supports hard and soft voting; VotingRegressor averages numerical outputs.

```python
from sklearn.ensemble import VotingClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
model = VotingClassifier(estimators=[
    ('nb', GaussianNB()), ('svm', SVC()),
    ('knn', KNeighborsClassifier())], voting='hard')
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
```
For soft voting, all models must support `predict_proba` (for SVC, enable `probability=True`). Fit any scaling inside a pipeline using training data only; see [[feature-scaling]].
