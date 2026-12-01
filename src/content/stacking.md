---
id: stacking
title: Stacking (Stacked Generalization)
type: algorithm
prerequisites: []
related:
- k-fold
- random-forest
- logistic-regression
- voting-ensemble
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Stacking (stacked generalization) learns how to combine the predictions of multiple base estimators using a final estimator called a meta-model. The lecture introduces multistage problems: predict rainfall and river level before predicting floods, or predict major company stocks before predicting a stock index. These illustrate model outputs becoming inputs to another model.

> ✦ Added by AI — standard stacking workflow, leakage prevention, worked example and code.

## Architecture

```mermaid
flowchart LR
 X[Input features] --> A[Base model 1]
 X --> B[Base model 2]
 X --> C[Base model 3]
 A --> Z[Prediction features]
 B --> Z
 C --> Z
 Z --> M[Meta-model]
 M --> P[Final prediction]
```

## Training using out-of-fold predictions
A meta-model should not simply learn from predictions made by base models on the same rows used to fit them. Such predictions can be unrealistically accurate.

1. Split the training set into K folds.
2. For each base estimator, train on K-1 folds and predict the held-out fold.
3. Repeat until every training row has predictions from models that did not train on it.
4. Combine these out-of-fold predictions as a new feature matrix Z.
5. Fit the meta-model on Z and the original training target.
6. Refit the base estimators on the full training set for inference.
7. For a new observation, generate base predictions and pass them to the trained meta-model.

## Worked example
| Row | Model A OOF probability | Model B OOF probability | Target |
|---|---:|---:|---:|
| 1 | 0.8 | 0.6 | 1 |
| 2 | 0.2 | 0.4 | 0 |
| 3 | 0.5 | 0.9 | 1 |
| 4 | 0.4 | 0.1 | 0 |

A logistic meta-model learns coefficients using the two prediction columns. Suppose its illustrative fitted logit is -2+2p_A+3p_B. For new probabilities 0.7 and 0.4, logit=0.6 and sigmoid probability is about 0.646. The predicted class is 1 at threshold 0.5. The coefficients are illustrative, not fitted from the four-row table.

## Python classification

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import StackingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
model = StackingClassifier(estimators=[
    ('rf',RandomForestClassifier(n_estimators=60,random_state=42)),
    ('svm',make_pipeline(StandardScaler(),SVC(probability=True,random_state=42)))
], final_estimator=LogisticRegression(max_iter=1000),cv=5,
   stack_method='predict_proba',n_jobs=2)
model.fit(X_train,y_train)
print(classification_report(y_test,model.predict(X_test)))
```

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from sklearn.ensemble import StackingRegressor, RandomForestRegressor
from sklearn.linear_model import Ridge
from sklearn.tree import DecisionTreeRegressor
model = StackingRegressor(estimators=[('rf',RandomForestRegressor(n_estimators=50,random_state=42)),('tree',DecisionTreeRegressor(max_depth=3,random_state=42))],final_estimator=Ridge(),cv=5)
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred))
print("R2:", r2_score(y_test, pred))
```

## Parameters and distinctions
`estimators` lists base learners; `final_estimator` learns combination; `cv` controls out-of-fold construction; `passthrough=True` includes original features along with predictions. For binary probability stacking, sklearn removes one redundant probability column per estimator. A simple chain of models is not necessarily standard stacking. Stock prediction requires chronological validation; random folds can leak future information.

## Advantages and limitations
Can exploit different model strengths, but requires more fits, memory and data. A flexible meta-model can overfit. Compare against [[voting-ensemble]] and each base learner. Avoid using the held-out test set to train or tune the combiner.

## Interview questions
**Voting vs stacking?** Fixed aggregation versus learned combination. **Why OOF predictions?** To make meta-training resemble unseen-data prediction. **Can it use regression?** Yes, with a regression meta-model.

## References
- Day 6 slides 2 and 18, handwritten stacking diagram.
- [StackingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.StackingClassifier.html)
- [StackingRegressor API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.StackingRegressor.html)
