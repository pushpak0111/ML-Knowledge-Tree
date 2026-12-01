---
id: random-forest
title: Random Forest
type: algorithm
prerequisites:
- bagging
- decision-tree
related:
- random-forest-parameters
- out-of-bag-score
- decision-tree
- ensemble-aggregation
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Random Forest is an ensemble of decision trees used for classification and regression. It combines row sampling with random feature selection at each split. See [[decision-tree]] and [[bagging]].

## Training
1. Draw a bootstrap dataset for each tree.
2. At each node, randomly select a subset of features and find a useful split among them.
3. Repeat until a stopping criterion is reached.
4. Train many trees independently; use parallel workers if appropriate.
5. Combine their predictions. The trees are diverse because their training samples and candidate features differ.

```mermaid
flowchart TD
 D[Training rows] --> B1[Bootstrap 1]
 D --> B2[Bootstrap 2]
 D --> B3[Bootstrap 3]
 B1 --> T1[Tree 1 random features]
 B2 --> T2[Tree 2 random features]
 B3 --> T3[Tree 3 random features]
 T1 --> A[Average outputs]
 T2 --> A
 T3 --> A
 A --> P[Prediction]
```

> ✦ Added by AI — expanded training explanation, diagram, examples and code.

## Prediction mathematics
For classification, scikit-learn averages tree class probabilities (the class proportions in the relevant leaves) and chooses the largest probability:
$$\hat c=\arg\max_c\frac{1}{T}\sum_{t=1}^{T}p_t(c\mid x).$$
For regression, average the numerical outputs:
$$\hat y=\frac{1}{T}\sum_{t=1}^{T}f_t(x).$$

## Worked example
Three trees predict disease probability 0.9, 0.4, 0.8. Average=0.7, so class 1 at threshold 0.5. For regression predictions 30, 36, 39, mean=35. With ordinary constant-leaf regression trees, the forest cannot extrapolate beyond the training target range.

## Classification implementation

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier(n_estimators=150, max_features="sqrt", max_samples=0.8, oob_score=True, n_jobs=-1, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))
```

```python
print('OOB:', model.oob_score_)
print('Top feature indices:', model.feature_importances_.argsort()[-5:][::-1])
```

## Regression implementation

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from sklearn.ensemble import RandomForestRegressor
model = RandomForestRegressor(n_estimators=100, max_depth=8, random_state=42, n_jobs=-1)
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred))
print("R2:", r2_score(y_test, pred))
```

## Advantages
- Two sources of randomness help reduce correlated errors and variance.
- Fits nonlinear interactions; usually no feature scaling needed.
- Independent trees allow parallel training and prediction.
- Supports feature importance and [[out-of-bag-score]] as diagnostic tools.

## Disadvantages
More trees require more memory and inference time. Sparse text data may be better served by linear models; this is not an absolute restriction. Impurity-based importance can favor high-cardinality features; use held-out permutation importance when appropriate. Deep trees may still overfit, and regression extrapolation is limited.

## Tuning and evaluation
Use [[random-forest-parameters]] for n_estimators, max_features, max_samples, max_depth and OOB diagnostics. Compare with a single tree using [[classification-evaluation]] or [[regression-evaluation]].

## Interview questions
**How is RF different from bagging?** Random features at splits. **Does it use soft voting?** scikit-learn classification averages tree probabilities. **Does increasing trees always improve accuracy?** No; improvements may plateau. **Can it train in parallel?** Yes.

## References
- Day 6 slides 11–13 and handwritten Random Forest sketch.
- [RandomForestClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html)
