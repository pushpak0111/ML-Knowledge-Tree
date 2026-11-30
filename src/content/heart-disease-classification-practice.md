---
id: heart-disease-classification-practice
title: "Practice: Heart Disease Classification"
type: concept
prerequisites: []
related: ["logistic-regression", "classification-report", "stratified-split"]
alsoRelevantTo: []
source: Day 5 notebook
---

Dataset: `cleaned_76hd.csv`, the completely cleaned version of the heart disease data: 282 rows × 39 columns. **V58 is the target column.**

## Code from your notebook
```python
import pandas as pd
df = pd.read_csv("/content/cleaned_76hd.csv")
X = df.drop("V58", axis=1)
Y = df['V58']                                  # X: (282, 38), Y: (282,)

from sklearn.model_selection import train_test_split
X_train, X_test, Y_train, Y_test = train_test_split(X, Y, test_size=0.3,
                                                    random_state=7, stratify=Y)
# (197, 38) train and (85, 38) test

from sklearn.linear_model import LogisticRegression
lr = LogisticRegression(random_state=7, class_weight="balanced")
lr.fit(X_train, Y_train)
Y_pred_lr = lr.predict(X_test)

from sklearn.metrics import classification_report
print(classification_report(Y_test, Y_pred_lr))
```
Result: accuracy **0.78**; class 0 precision 0.81 / recall 0.76; class 1 precision 0.74 / recall 0.79 ([[classification-report]]).

Concepts used: [[stratified-split]] (`stratify=Y`), [[random-state]], [[logistic-regression-parameters]] (`class_weight`).

## Your to-do list: try these models next and compare
- Gaussian NB and Bernoulli NB ([[naive-bayes-types]])
- LinearSVC, and SVC with the RBF kernel ([[svm]])
- DecisionTreeClassifier ([[decision-tree]])
- KNeighborsClassifier ([[knn]])
