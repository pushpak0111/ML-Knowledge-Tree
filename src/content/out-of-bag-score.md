---
id: out-of-bag-score
title: Out-of-Bag (OOB) Score
type: metric
prerequisites: []
related:
- bootstrapping
- random-forest-parameters
- training-and-testing
alsoRelevantTo: []
source: Day 6 lecture slides + handwritten notes
---

## Definition
Each tree is tested on samples that are not present in its own training data (slide 13).

## Example
> ✦ Added by AI

Using the lecture's D1, D2, D3 samples in [[bootstrapping]], row 9 is absent in D1, so model 1 can make an OOB prediction for row 9. Row 2 is absent in D3, so model 3 can make an OOB prediction for row 2. Combine predictions from all eligible trees for each row and compare to the true labels.

```python
from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier(n_estimators=100,
    bootstrap=True, oob_score=True, random_state=7)
model.fit(X_train, y_train)
print(model.oob_score_)
```
`oob_score=True` enables computation; `False` disables it. Neither Boolean setting tells whether the model is good. A high measured score can be evidence of generalization, but an independent test set is still useful. Small forests can leave some rows without OOB predictions.
