---
id: random-forest-parameters
title: Random Forest Parameters
type: technique
prerequisites: []
related:
- out-of-bag-score
- dt-max-depth
- dt-max-features
- k-fold
alsoRelevantTo: []
source: Day 6 lecture slides + handwritten notes
---

## Parameters from lecture and handwritten notes
| Parameter | Meaning |
|---|---|
| `n_estimators` | Number of decision trees; tune using GridSearch |
| `max_samples` | Number or fraction of rows to draw; lecture suggests 0.8 |
| `max_features` | Number of features considered at each split |
| `oob_score` | Enable out-of-bag evaluation |
| `max_depth` | Limit tree depth and memory |
| `n_jobs` | -1 requests all available processors |

## Technical clarifications
> ✦ Added by AI: `max_samples=None` uses the full training row count for bootstrap draws; 1 as an integer means one draw, while 1.0 as a float means the full fraction. `max_features` controls candidate features, not a permanently selected list of best features. Typical classifier default is `sqrt`; regressor default is 1.0. High values can increase correlation across trees; very low values can weaken trees. `oob_score=True` enables a measurement, not a guarantee of good generalization. See [[out-of-bag-score]].

## Tuning example
> ✦ Added by AI

```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import GridSearchCV
model = RandomForestClassifier(random_state=7, n_jobs=1)
search = GridSearchCV(model, {
    'n_estimators': [50, 100],
    'max_depth': [5, None],
    'max_features': ['sqrt', 0.8]
}, cv=5, scoring='f1_macro', n_jobs=-1)
search.fit(X_train, y_train)
print(search.best_params_)
```
Tune on training folds only; keep test data untouched. See [[k-fold]], [[dt-max-depth]], [[dt-max-features]].
