---
id: min-max-scaler
title: "MinMax Scaler"
type: technique
prerequisites: []
related: ["standard-scaler", "robust-scaler"]
alsoRelevantTo: []
source: Day 2 handwritten notes
---

$$x_{new} = \frac{x - x_{min}}{x_{max} - x_{min}}$$

- Values end up **between 0 and 1**.
- "Used when image processing" (your notes).

> ✦ Added by AI (code)
```python
from sklearn.preprocessing import MinMaxScaler
mm = MinMaxScaler()
X_train_scaled = mm.fit_transform(X_train)
X_test_scaled = mm.transform(X_test)
```
Compare [[standard-scaler]] and [[robust-scaler]]. Part of [[feature-scaling]].
