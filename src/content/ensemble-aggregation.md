---
id: ensemble-aggregation
title: Ensemble Aggregation and Voting
type: technique
prerequisites: []
related:
- bagging
- random-forest
- voting-ensemble
alsoRelevantTo:
- classification
- regression
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Aggregation is the final step in which predictions from several estimators become a single output. Classification uses hard or soft voting; regression commonly uses a numerical average. Weights can express different model importance.

## Hard voting
Each estimator predicts a class. The most frequent class wins. For A, B, A the output is A. For binary labels, a majority can be calculated by counting ones and zeros. Multiclass voting uses the same idea.

## Soft voting
Each estimator predicts a probability for every class. The probabilities are combined class by class and the largest aggregate is selected.

> ✦ Added by AI — worked calculations and formulas.

| Model | P(A) | P(B) | Predicted class |
|---|---:|---:|---|
| M1 | 0.51 | 0.49 | A |
| M2 | 0.52 | 0.48 | A |
| M3 | 0.01 | 0.99 | B |

Hard voting gives A (two votes). Soft voting gives B: mean P(A)=0.3467 and P(B)=0.6533. Confidence changes the outcome.

## Mathematics
For class c, model m and nonnegative weight $w_m$:
$$\hat c_{hard}=\arg\max_c\sum_m w_m\,\mathbf{1}[h_m(x)=c]$$
$$\hat c_{soft}=\arg\max_c\frac{\sum_m w_m p_m(c\mid x)}{\sum_m w_m}$$
For regression:
$$\hat y=\frac{\sum_m w_m f_m(x)}{\sum_m w_m}.$$
With predictions 100,120,150 and weights 1,2,1, the weighted result is (100+240+150)/4=122.5, versus unweighted 123.33.

## Python calculation

```python
import numpy as np
from collections import Counter
labels = ['A', 'A', 'B']
print(Counter(labels).most_common(1)[0][0])
prob = np.array([[.51,.49],[.52,.48],[.01,.99]])
print(np.array(['A','B'])[prob.mean(axis=0).argmax()])
print(np.average([100,120,150], weights=[1,2,1]))
```

## Practical considerations
Use common class ordering when combining probabilities. Prefer reliable probability calibration for soft voting. Define a deterministic tie rule. Choose weights on validation data, not the test set. In scikit-learn [[random-forest]] classification, trees contribute class probabilities rather than only hard labels.

## Interview questions
**Can hard and soft voting disagree?** Yes, as above. **Can soft voting use a model without probabilities?** Not directly. **What does regression vote on?** Numerical predictions.

## References
- Day 6 slide 9 and handwritten aggregation notes.
- [VotingClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.VotingClassifier.html)
- [VotingRegressor](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.VotingRegressor.html)
