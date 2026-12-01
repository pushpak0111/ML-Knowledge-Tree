---
id: catboost
title: CatBoost (Categorical Gradient Boosting)
type: algorithm
prerequisites: []
related:
- ordered-boosting
- tree-growth-strategies
- encoding-categorical-features
alsoRelevantTo:
- classification-algorithms
- regression-algorithms
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
CatBoost is a gradient boosting library particularly useful for categorical features. Its name refers to categorical boosting. It supports numerical, categorical, and configured text features. The lecture highlights symmetric trees and ordered boosting.

> ✦ Added by AI — categorical processing details, examples and code.

## Why categorical data is special
A column such as City has labels Pune, Mumbai and Nashik. Assigning arbitrary integers can introduce an artificial ordering. One-hot encoding may grow very wide for high-cardinality features. CatBoost can transform categorical information internally using combinations and ordered statistics. See [[encoding-categorical-features]] and [[ordered-boosting]].

## How it works
1. Identify categorical columns explicitly.
2. Construct numerical representations of categories, using ordered target statistics where applicable.
3. Fit successive trees to improve the loss.
4. With the default symmetric growth policy, all nodes at the same depth use the same split condition.
5. Aggregate the trees into a final prediction.

## Symmetric tree example

```mermaid
flowchart TD
 R{Age > 30} -->|Yes| L{Income > 50k}
 R -->|No| Q{Income > 50k}
 L --> A[Leaf 1]
 L --> B[Leaf 2]
 Q --> C[Leaf 3]
 Q --> D[Leaf 4]
```

A depth-2 symmetric tree has four leaves, with the same second-level test on both branches. This is different from arbitrary depth-wise trees. See [[tree-growth-strategies]].

## Python with categorical columns
`pip install catboost`

```python
import pandas as pd
from catboost import CatBoostClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
# Small illustrative dataset; use more rows for meaningful evaluation.
X = pd.DataFrame({'city':['Pune','Mumbai','Pune','Nashik']*20,
                  'plan':['Basic','Pro','Pro','Basic']*20,
                  'usage':list(range(80))})
y = ((X['plan']=='Basic') & (X['usage']%3!=0)).astype(int)
X_train,X_test,y_train,y_test = train_test_split(
    X,y,test_size=0.25,stratify=y,random_state=42)
model = CatBoostClassifier(iterations=100,depth=4,learning_rate=0.05,
                           verbose=False,random_seed=42)
model.fit(X_train,y_train,cat_features=['city','plan'])
print(classification_report(y_test,model.predict(X_test)))
```

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from catboost import CatBoostRegressor
model = CatBoostRegressor(iterations=100, depth=4, learning_rate=0.05, verbose=False, random_seed=42)
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred))
print("R2:", r2_score(y_test, pred))
```

## Parameters
`iterations` sets rounds; `depth` controls tree size; `learning_rate` scales updates; `l2_leaf_reg` regularizes leaves; `cat_features` identifies categorical columns; `boosting_type` selects Plain or Ordered where supported; `grow_policy` controls tree structure.

## Advantages and limitations
Avoids many manual encodings, handles complex category interactions and often works well on heterogeneous tabular data. Categorical columns must be represented correctly; cleaning, label checks, missing category handling and independent validation are still necessary. Ordered boosting can cost more training time. Not every CatBoost tree is symmetric if another growth policy is chosen.

## Interview questions
**Does CatBoost need one-hot encoding?** Usually not for explicitly declared categorical features. **Is preprocessing completely unnecessary?** No. **What is symmetric growth?** Shared split per level. **Why ordered statistics?** To reduce target leakage in category encodings.

## References
- Day 6 slide 16 and CatBoost handwritten notes.
- [Categorical features](https://catboost.ai/docs/en/features/categorical-features)
- [Training parameters](https://catboost.ai/docs/en/references/training-parameters/common)
