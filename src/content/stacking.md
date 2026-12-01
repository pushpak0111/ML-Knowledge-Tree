---
id: stacking
title: Stacking (Stacked Generalization)
type: algorithm
prerequisites: []
related:
- k-fold
- random-forest
- logistic-regression
- voting-ensemble
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture slides + handwritten notes
---

## Lecture definition
Output of one ML model is given as input to another model. Used to solve multi-stage problems. Lecture compares this idea with neural network layers.

## Examples from lecture
- Flood prediction: predict river water level and rainfall, then predict flood conditions using both outputs.
- Stock index prediction: predict major company stocks, then predict the index.
- Handwritten diagram: D1 → M1 → M2 → Mn → output.

## Standard stacking architecture
> ✦ Added by AI: The sequential diagram is a general multi-stage pipeline. Standard stacked generalization usually trains multiple base learners and feeds their out-of-fold predictions to a meta-model. This helps avoid training the meta-model on overly optimistic in-sample predictions.

```mermaid
flowchart LR
 D[Training features] --> A[Base model A]
 D --> B[Base model B]
 D --> C[Base model C]
 A --> O[Out-of-fold predictions]
 B --> O
 C --> O
 O --> M[Meta model]
 M --> P[Final prediction]
```

## Python
> ✦ Added by AI (illustrative code)

```python
from sklearn.ensemble import StackingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import GaussianNB
model = StackingClassifier(estimators=[
    ('rf', RandomForestClassifier(n_estimators=50, random_state=7)),
    ('nb', GaussianNB())], final_estimator=LogisticRegression(), cv=5)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
```
For regression use StackingRegressor. See [[k-fold]], [[logistic-regression]], [[random-forest]]. Advantages: combines complementary models; disadvantages: extra compute, complexity and leakage risk if trained improperly.
