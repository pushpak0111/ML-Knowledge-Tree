---
id: bootstrapping
title: Bootstrapping (Sampling with Replacement)
type: technique
prerequisites: []
related:
- bagging
- out-of-bag-score
- random-state
alsoRelevantTo: []
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Bootstrapping creates resampled datasets from an original training set by drawing observations with replacement. A selected row can appear multiple times. Different draws give different training sets for [[bagging]].

## Classroom example
Original data: [0,1,2,3,4,5,6,7,8,9]. The classroom illustration selects eight distinct rows and fills the remaining two positions by repetition:

| Dataset | Eight selected rows | Repeated rows |
|---|---|---|
| D1 | 4,0,3,1,6,8,2,5 | 3,6 |
| D2 | 9,3,1,6,7,2,5,8 | 8,1 |
| D3 | 9,3,1,0,7,4,5,8 | 4,9 |

Each resulting dataset contains ten entries but only eight distinct entries. The missing rows can illustrate [[out-of-bag-score]].

> ✦ Added by AI — standard bootstrap definition, probability calculation and code.

## Standard bootstrap versus the classroom illustration
A standard bootstrap draws every position independently with replacement. It does not force a fixed proportion of distinct rows. With `max_samples=0.8`, eight draws are made from ten rows, rather than selecting eight unique rows and filling two extra positions. Sampling without replacement is a different procedure.

## Mathematics
For n original rows and m independent draws, the probability that row i never appears is
$$P(i\text{ absent})=(1-1/n)^m.$$
With m=n and large n, this tends to $e^{-1}\approx0.368$. Thus a full-size bootstrap typically contains about 63.2% distinct rows. With n=10 and m=8, absence probability is $0.9^8\approx0.4305$.

## Python from scratch

```python
import numpy as np
rng = np.random.default_rng(42)
rows = np.arange(10)
for i in range(3):
    sample = rng.choice(rows, size=8, replace=True)
    oob = np.setdiff1d(rows, sample)
    print(sample, 'unique:', len(np.unique(sample)), 'OOB:', oob)
```

## Why it works
A row repeated in one dataset may be absent in another. The fitted estimators see different empirical distributions, so their errors need not be identical. Aggregation can reduce variance. With too few rows or very rare labels, some draws may omit important classes; evaluate carefully.

## Interview questions
**Can a bootstrap contain duplicates?** Yes. **Does 80% sampling mean 80% unique rows?** No. **Should the test set be bootstrapped into training?** No. Keep evaluation independent.

## References
- Day 6 lecture slides 5–7.
- [BaggingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.BaggingClassifier.html)
