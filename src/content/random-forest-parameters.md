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
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Hyperparameters control the construction and size of a Random Forest. They are chosen before fitting, unlike split thresholds learned from data.

## Main parameters
| Parameter | Meaning | Practical effect |
|---|---|---|
| n_estimators | Number of trees | More trees often stabilize prediction; increases cost |
| max_samples | Bootstrap draw size | Smaller draws increase sampling diversity; may weaken trees |
| max_features | Candidate features at each split | Controls feature randomness |
| oob_score | Enable OOB estimation | Produces diagnostic score after fitting |
| max_depth | Maximum depth per tree | Limits complexity and memory |
| n_jobs | Parallel workers | -1 uses available processors |
| bootstrap | Sample rows with replacement | Required for OOB |
| random_state | Reproducible randomness | Fix during experiments |

> ✦ Added by AI — details, tuning example and correction of parameter meanings.

## Understanding max_samples and max_features
With 1,000 rows and max_samples=0.8, an unweighted bootstrap draws 800 rows with replacement. The number of distinct rows can be smaller. max_samples=None ordinarily uses the full training row count for draw size. With 25 features and max_features='sqrt', about 5 features are considered at a split. They are randomly selected candidates, not the five globally best features. Classifier default is 'sqrt'; regressor default is 1.0 (all features). A very low value can weaken splits; a high value may increase correlation between trees.

## Depth and regularization
max_depth=None permits growth subject to other stopping rules. A smaller depth, larger min_samples_leaf or min_samples_split can reduce overfitting. See [[dt-max-depth]] and [[dt-max-features]].

## Out-of-bag flag
`oob_score=True` requests evaluation; it does not guarantee generalization. Inspect `oob_score_` after fitting. See [[out-of-bag-score]].

## Grid search implementation

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import GridSearchCV, StratifiedKFold
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
params = {'n_estimators':[50,100], 'max_depth':[4,8,None],
          'max_features':['sqrt',0.5], 'max_samples':[0.7,1.0]}
search = GridSearchCV(RandomForestClassifier(random_state=42, n_jobs=1),
                      params, cv=cv, scoring='f1_macro', n_jobs=-1)
search.fit(X_train,y_train)
print(search.best_params_, search.best_score_)
print(classification_report(y_test, search.predict(X_test)))
```

## How to interpret results
Tune using training folds only. `best_score_` is the average validation score, not the final test score. Avoid nested parallelism by parallelizing the outer search and keeping individual forests single-threaded. Select a metric that reflects the actual cost of errors; see [[classification-metrics]].

## Interview questions
**max_samples vs max_features?** Rows per tree vs candidate columns per split. **Does n_jobs affect model complexity?** No. **Can OOB work without bootstrap?** No in standard sklearn forests.

## References
- Day 6 slide 13 and handwritten parameter list.
- [RandomForestClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html)
