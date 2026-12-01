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
source: Day 6 lecture slides + handwritten notes
---

## Lecture example (slide 7)
Original data: `[0,1,2,3,4,5,6,7,8,9]`. Assume `n_estimators=3` and 80% original unique samples, with 20% repetition in this illustration.

| Dataset | Selected rows | Repeated rows |
|---|---|---|
| D1 | 4,0,3,1,6,8,2,5 | 3,6 |
| D2 | 9,3,1,6,7,2,5,8 | 8,1 |
| D3 | 9,3,1,0,7,4,5,8 | 4,9 |

Each dataset differs; each trains its own estimator.

## Technical clarification
> ✦ Added by AI: Standard bootstrap sampling draws with replacement on every draw; it does not enforce exactly 80% unique rows followed by 20% duplicates. In scikit-learn, `max_samples=0.8` means draw 80% of the original row count (8 draws for 10 rows), not 10 draws with exactly 8 unique rows. For n draws from n rows, the expected fraction of unseen rows approaches $e^{-1}$, about 36.8%.

```python
import numpy as np
rng = np.random.default_rng(7)
rows = rng.choice(10, size=8, replace=True)
print(rows)
```
Unselected rows can be used in [[out-of-bag-score]].
