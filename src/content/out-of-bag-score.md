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
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
An out-of-bag observation is a training row omitted from a particular tree's bootstrap sample. That tree can predict it without having trained on it. Combining only such predictions for each row gives an internal generalization estimate.

## Example
| Tree | Rows included in bootstrap | OOB rows |
|---|---|---|
| T1 | A,A,B,D | C |
| T2 | B,C,C,D | A |
| T3 | A,B,B,C | D |
| T4 | A,C,D,D | B |

Each row receives an OOB prediction from at least one tree here. With more trees, most rows receive several predictions.

> ✦ Added by AI — calculation, limitations and code.

## Probability and scoring
For n rows and m draws, absence probability is $(1-1/n)^m$. For full-size sampling it approaches 36.8%; see [[bootstrapping]]. For row i let $S_i$ be the trees that excluded it. Average their predictions only. For classification, compare the resulting class with the true label; the default score is accuracy. If 90 of 100 eligible rows are correct, OOB accuracy is 0.90. Default OOB score for standard regression forests is R-squared.

## Python implementation

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier(n_estimators=200, bootstrap=True, oob_score=True, random_state=42, n_jobs=-1)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))
```

```python
print('OOB accuracy:', model.oob_score_)
print('OOB probabilities:', model.oob_decision_function_[:5])
print('Test accuracy:', model.score(X_test,y_test))
```

## Interpretation
A high OOB score is encouraging, not proof of deployment performance. Few trees can leave rows without reliable OOB predictions. Preprocessing or feature selection fitted globally before the forest may compromise independence. Grouped or temporal data needs appropriate validation rather than random row sampling. Keep a final test set for unbiased evaluation after tuning.

## OOB versus cross-validation
OOB reuses omitted bootstrap observations; [[k-fold]] explicitly fits on folds and works for more estimator types. OOB is convenient for forests, but it is not a replacement for every validation design.

## Interview questions
**Is oob_score a score itself?** The parameter is a switch; oob_score_ is the result. **Why 36.8%?** The probability of zero selections tends to e^-1. **Can an OOB row be used by other trees?** Yes.

## References
- Day 6 slide 13.
- [OOB errors example](https://scikit-learn.org/stable/auto_examples/ensemble/plot_ensemble_oob.html)
