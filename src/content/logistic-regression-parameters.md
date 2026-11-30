---
id: logistic-regression-parameters
title: "Logistic Regression Parameters"
type: technique
prerequisites: []
related: ["logistic-regression", "dt-class-weight"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

- **solver** = 'saga', 'liblinear', 'lbfgs': the algorithm by which we update the values of the coefficients (b0, b1, b2) to find the right line. Per scikit-learn's documentation the **SAGA solver is often the best choice**. SAGA is a variant of SAG (Stochastic Average Gradient). `liblinear` supports both L1 and L2; L1, L2 and Elastic-Net are all supported only by `saga`.
- **l1_ratio:** helps you apply the penalty. `l1_ratio = 1` → **L1 penalty**; `l1_ratio = 0` → **L2 penalty**; `0 < l1_ratio < 1` → **elasticnet** (both), and it tells the portion of L1.
- **class_weight:** `balanced` (see [[dt-class-weight]] for what it means).
- **C:** regularization parameter (like in SVM). **Small value → high regularization** (less misclassification allowed). **High value → low regularization** (more misclassification allowed).

## Code from your notebook
```python
from sklearn.linear_model import LogisticRegression
lr = LogisticRegression(random_state=7, class_weight="balanced")
lr.fit(X_train, Y_train)
Y_pred_lr = lr.predict(X_test)
```
Part of [[logistic-regression]]; the SVM version of C is in [[svm-parameters]].
