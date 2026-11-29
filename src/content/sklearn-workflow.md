---
id: sklearn-workflow
title: "Standard scikit-learn Steps"
type: technique
prerequisites: []
related: ["training-and-testing", "k-means"]
alsoRelevantTo: []
source: Day 2 handwritten notes
---

**Whenever we are doing any machine learning task** (from your handwritten notes):
1. **Import** the algorithm.
2. **Create an instance** of the imported class.
3. **Training** using the `fit()` function.
4. **Predict** on test data using the `predict()` function.

## Example from your notebook
```python
from sklearn.cluster import KMeans            # 1. import
mykmeans = KMeans(3, random_state=7)          # 2. create instance
mykmeans.fit(X_train)                         # 3. training
y_pred = mykmeans.predict(X_test)             # 4. predict on test data
```
Training vs testing: [[training-and-testing]]. Algorithm: [[k-means]].
