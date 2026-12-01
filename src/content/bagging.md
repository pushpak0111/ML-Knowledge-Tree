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
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Bagging stands for Bootstrap Aggregation. It creates multiple sampled datasets, trains estimators on them and combines their predictions. The models can be trained independently, which makes parallel computing possible.

## Three stages
1. [[bootstrapping]]: draw rows from the training dataset with replacement.
2. Model training: fit one estimator on each sampled dataset.
3. [[ensemble-aggregation]]: combine the outputs into a final prediction.

![Bagging workflow](https://media.geeksforgeeks.org/wp-content/uploads/20210707140912/Bagging.png)
*Diagram referenced in the original lecture, slide 6.*

```mermaid
flowchart LR
 D[Training data] --> D1[Sample 1]
 D --> D2[Sample 2]
 D --> D3[Sample 3]
 D1 --> M1[Estimator 1]
 D2 --> M2[Estimator 2]
 D3 --> M3[Estimator 3]
 M1 --> A[Aggregate]
 M2 --> A
 M3 --> A
 A --> P[Prediction]
```

> ✦ Added by AI — diagram, numerical explanation and practical implementation.

## Worked example
Suppose three decision trees predict whether a customer will leave: Yes, No, Yes. Majority voting gives Yes. If they instead predict sales of 80, 100 and 120, the mean is 100.

For equally variable estimators with error variance $\sigma^2$ and pairwise error correlation $\rho$, the mean has variance
$$\sigma^2\left(\rho+\frac{1-\rho}{M}\right).$$
With three independent estimators and variance 9, the mean has variance 3. When errors are perfectly correlated, variance stays 9. This explains why sampling and model diversity matter.

## Implementation

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import BaggingClassifier
from sklearn.tree import DecisionTreeClassifier
model = BaggingClassifier(estimator=DecisionTreeClassifier(max_depth=5), n_estimators=50, max_samples=0.8, bootstrap=True, random_state=42, n_jobs=-1)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))
```

## Parameters and behaviour
| Parameter | Meaning |
|---|---|
| estimator | Model cloned for each draw |
| n_estimators | Number of fitted learners |
| max_samples | Number or fraction of training draws |
| bootstrap | Whether sampling uses replacement |
| max_features | Feature subset for each base estimator |
| n_jobs | Parallel workers |

The lecture also mentions mixing Naive Bayes, SVM and KNN. A heterogeneous ensemble is possible, but standard scikit-learn BaggingClassifier clones a single estimator specification; use [[voting-ensemble]] or [[stacking]] for different algorithm types.

## Advantages and disadvantages
Bagging is useful for unstable learners such as deep trees and can reduce variance. Training multiple estimators costs memory and compute; it may not improve a strongly biased model. [[random-forest]] adds feature randomization at tree splits.

## Interview questions
**Bagging vs boosting?** Bagging fits independent learners; boosting fits successive corrections. **Why replacement?** It creates varied datasets. **Does bagging eliminate overfitting?** No, it can reduce it.

## References
- Day 6 lecture slides 5–10.
- [BaggingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.BaggingClassifier.html)
