---
id: ordered-boosting
title: Ordered Boosting
type: technique
prerequisites: []
related:
- catboost
- target-encoding
- test-data-preprocessing
alsoRelevantTo: []
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Ordered boosting is a CatBoost technique designed to reduce prediction shift that can arise when a training example's own target influences the model used to calculate its training gradient. The classroom illustration separates training and loss calculation; the full method uses ordered prefixes of permutations rather than just one fixed two-way split.

> ✦ Added by AI — distinction from ordered categorical statistics and illustrative calculations.

## Ordered categorical statistics
Target encoding can leak the target if a row contributes to its own encoding. Consider rows in a random order:

| Position | City | Target | Earlier Pune targets |
|---|---|---:|---|
| 1 | Pune | 1 | None |
| 2 | Mumbai | 0 | 1 |
| 3 | Pune | 0 | 1 |
| 4 | Pune | 1 | 1,0 |

A simplified smoothed encoding for current category c is
$$z_i=\frac{\sum_{j<i,\,c_j=c_i}y_j+a p}{\sum_{j<i}\mathbf1[c_j=c_i]+a}.$$
Use prior p=0.5 and a=1. Pune row 1 gets 0.5; row 3 gets (1+0.5)/2=0.75; row 4 gets (1+0+0.5)/3=0.5. The current target is excluded. This illustrates ordered target statistics; CatBoost has additional implementation details.

## Ordered boosting itself
A prediction for a training observation can be constructed from models using earlier observations in a permutation. Its gradient is evaluated using that prediction, reducing contamination from its own target. Multiple permutations and efficient approximations make the method practical. Ordered target statistics and ordered boosting address related but distinct leakage problems.

```mermaid
flowchart LR
 A[Random permutation] --> B[Earlier observations]
 B --> C[Prefix model or statistics]
 C --> D[Predict current row]
 D --> E[Calculate gradient using current target]
```

## Python configuration

```python
from catboost import CatBoostClassifier
model = CatBoostClassifier(iterations=100, depth=4,
                           boosting_type='Ordered', task_type='CPU',
                           verbose=False, random_seed=42)
# Fit on your training data with categorical column names when applicable.
# model.fit(X_train, y_train, cat_features=['city'])
```

## Limitations and interview questions
Ordered techniques reduce a particular source of leakage but do not remove all overfitting. Maintain independent validation and time-aware splitting when appropriate. **Is ordered boosting just a train/test split?** No. **Is it identical to ordered target encoding?** No; one concerns gradient estimation, the other category representation. See [[catboost]], [[target-encoding]] and [[test-data-preprocessing]].

## References
- Day 6 handwritten ordered boosting sketch and slide 16.
- [CatBoost reference papers](https://catboost.ai/docs/en/concepts/educational-materials-papers)
- [Categorical transformations](https://catboost.ai/docs/en/concepts/algorithm-main-stages_cat-to-numberic)
