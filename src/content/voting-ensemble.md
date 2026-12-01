---
id: voting-ensemble
title: Voting Classifier and Regressor
type: algorithm
prerequisites: []
related:
- ensemble-aggregation
- naive-bayes
- svm
- knn
alsoRelevantTo:
- classification
- regression
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
A voting ensemble combines several independently fitted models using a fixed rule. VotingClassifier produces class labels; VotingRegressor produces numerical predictions. Unlike boosting, one model does not need the errors of the previous model. Unlike stacking, there is no trained meta-model.

## Intuition and architecture
Combine the lecture's Naive Bayes, SVM and KNN models. Each algorithm has different assumptions: [[naive-bayes]] uses probabilities, [[svm]] uses a separating margin, and [[knn]] uses nearby observations. If their errors are complementary, combining them can be useful.

```mermaid
flowchart LR
 X[Training data] --> N[Naive Bayes]
 X --> S[SVM]
 X --> K[KNN]
 N --> V[Voting or averaging]
 S --> V
 K --> V
 V --> Y[Final prediction]
```

> ✦ Added by AI — expanded explanation, examples, parameters, diagrams and code.

## Training and prediction
1. Choose a list of estimators suitable for the same target.
2. Fit each on the training data, including its own preprocessing pipeline.
3. For a new row, collect class labels, probabilities or regression values.
4. Apply the aggregation rule. See [[ensemble-aggregation]] for complete formulas.

## Worked example: classification
Three models predict whether a customer will churn:

| Model | P(churn) | Predicted label |
|---|---:|---|
| Naive Bayes | 0.60 | Yes |
| SVM | 0.55 | Yes |
| KNN | 0.10 | No |

Hard vote: Yes wins 2–1. Soft vote: mean probability is (0.60+0.55+0.10)/3=0.4167, so No wins at a 0.5 threshold. If weights are 2,2,1, the probability becomes 0.48; weights should be selected on validation data.

## Python: hard and soft classification

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import VotingClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

estimators = [
    ('nb', GaussianNB()),
    ('svm', make_pipeline(StandardScaler(), SVC(probability=True, random_state=42))),
    ('knn', make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)))
]
for voting in ['hard', 'soft']:
    model = VotingClassifier(estimators=estimators, voting=voting)
    model.fit(X_train, y_train)
    print(voting)
    print(classification_report(y_test, model.predict(X_test)))
    if voting == 'soft':
        print(model.predict_proba(X_test[:3]))
```

Scaling belongs inside each relevant pipeline so it learns only from training data, including during cross-validation. Soft voting requires all constituent classifiers to expose `predict_proba`.

## VotingRegressor: numerical prediction
For predicted house prices 45, 50 and 55 lakh, equal voting gives 50 lakh. With weights 1,2,3, the result is 51.67 lakh.

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from sklearn.ensemble import VotingRegressor, RandomForestRegressor
from sklearn.linear_model import Ridge
from sklearn.tree import DecisionTreeRegressor
model = VotingRegressor(estimators=[('ridge', Ridge()), ('tree', DecisionTreeRegressor(max_depth=3, random_state=42)), ('forest', RandomForestRegressor(n_estimators=50, random_state=42))], weights=[1,1,2])
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred))
print("R2:", r2_score(y_test, pred))
```

## Important parameters
| Parameter | Purpose |
|---|---|
| estimators | Named estimator objects; fitted clones are stored in estimators_ |
| voting | hard or soft; classifier only |
| weights | Relative influence of each model |
| n_jobs | Parallel fitting where supported |
| flatten_transform | Shape of transformed probabilities in soft classifier |

## Choosing between methods
| Voting | Bagging | Stacking |
|---|---|---|
| Fixed rule | Random resampling | Learned combiner |
| Often different algorithms | Commonly same algorithm | Often different algorithms |
| Same supplied training data | Different draws | Out-of-fold meta-features |

## Advantages and limitations
Simple to implement, transparent combination and flexible model choices. But slow estimators can dominate latency, weak or correlated models can hurt performance, and uncalibrated probabilities can distort soft voting. Check each model's individual validation score and the ensemble score.

## Interview questions
**Why use soft voting?** It preserves confidence information. **Is voting bagging?** Not necessarily. **How do you tune weights?** Cross-validation on training data. **Does VotingRegressor accept voting='hard'?** No; it averages regression outputs.

## References
- Day 6 lecture slides 8–10.
- [VotingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.VotingClassifier.html)
- [VotingRegressor API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.VotingRegressor.html)
