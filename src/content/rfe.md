---
id: rfe
title: "RFE (Recursive Feature Elimination)"
type: technique
prerequisites: []
related: ["select-from-model"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

1. **Take a model.**
2. **Evaluate the model for all features first.**
3. **Eliminate a feature and check the performance:** remove the feature if the performance is constant or improves after removal.
4. **Repeat step 3 for all features one by one.**

The selected (estimated best) features are assigned **rank 1**; all other features are ranked differently. It is applicable to classification as well as regression models.

## Code from your notebook
```python
from sklearn.feature_selection import RFE
rfe = RFE(DecisionTreeClassifier(random_state=7))
rfe.fit(X_train, Y_train)

rfe.ranking_
for imp, col in sorted(zip(rfe.ranking_, X_train.columns)):
    print(col, imp)
```
Compare [[select-from-model]]. Part of [[feature-selection]].
