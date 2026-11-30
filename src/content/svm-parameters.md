---
id: svm-parameters
title: "SVM Parameters"
type: technique
prerequisites: []
related: ["svm", "logistic-regression-parameters"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

- **C:** regularization parameter (also called the slackness variable). **A higher value → less regularization, more misclassification is allowed.** Always positive.
- **kernel:** 'linear', 'rbf', 'poly', 'sigmoid' ([[kernel-functions]]).
- **gamma:** kernel coefficient for 'rbf', the **radius of impact** of the support vectors (how much each support vector impacts). **Less value:** more support vectors are selected, slow. **High value:** fewer support vectors are selected, fast. Needs fine tuning.
- **Note:** in optimization, SVM by default applies **L2 regularization** to keep the coefficients small.

> ✦ Added by AI (code)
```python
from sklearn.svm import SVC, LinearSVC
svc = SVC(kernel="rbf", C=1.0, gamma="scale", random_state=7)
svc.fit(X_train, Y_train)
```
Part of [[svm]]. Compare [[logistic-regression-parameters]].
