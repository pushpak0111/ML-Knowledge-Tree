---
id: random-forest
title: Random Forest
type: algorithm
prerequisites:
- bagging
- decision-tree
related:
- random-forest-parameters
- out-of-bag-score
- decision-tree
- ensemble-aggregation
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture slides + handwritten notes
---

## Definition
Used for classification and regression. Works like bagging with additional randomness in features. Uses decision trees as estimators (slides 11–13).

## Training and prediction
1. Create sampled datasets from training rows.
2. Train a [[decision-tree]] on each sample, considering a random subset of features at each split.
3. Aggregate all predictions. Classification uses soft voting (averaged probabilities); regression uses mean predictions.

```mermaid
flowchart LR
 D[Training data] --> B1[Sample 1]
 D --> B2[Sample 2]
 D --> BN[Sample n]
 B1 --> T1[Decision tree 1]
 B2 --> T2[Decision tree 2]
 BN --> TN[Decision tree n]
 T1 --> A[Aggregate]
 T2 --> A
 TN --> A
 A --> P[Prediction]
```
> ✦ Added by AI (diagram reconstructed from handwritten notes)

## Advantages
- Widely used, robust model.
- Two-way randomization helps reduce variance.
- Parallel computing is possible because trees train independently.

## Disadvantages
- More memory and time than linear models, potentially slow for very large data.
- Not very well suited to text / sparse data (lecture guideline).
- Regression predictions cannot extrapolate beyond the range of training target values for ordinary mean-leaf forests.

## Parameters
[[random-forest-parameters]] and [[out-of-bag-score]].

## Python
> ✦ Added by AI (illustrative code)

```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
model = RandomForestClassifier(n_estimators=100, max_samples=0.8,
    max_features='sqrt', max_depth=8, oob_score=True,
    bootstrap=True, n_jobs=-1, random_state=7)
model.fit(X_train, y_train)
print(model.oob_score_)
print(classification_report(y_test, model.predict(X_test)))
```
Use `RandomForestRegressor` for numerical targets and [[regression-evaluation]] for evaluation. Compare to [[boosting]] and [[overfitting]].
