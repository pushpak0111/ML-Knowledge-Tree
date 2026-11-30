---
id: robust-scaler
title: "Robust Scaler"
type: technique
prerequisites: []
related: ["standard-scaler", "min-max-scaler"]
alsoRelevantTo: []
source: Day 2 handwritten notes
---

$$x_{new} = \frac{x_{old} - \text{median}}{\text{IQR}}$$

IQR = inter quartile range.

> ✦ Added by AI: because it uses the median and IQR instead of the mean and std dev, extreme values affect it much less, which is why it is useful when [[standard-scaler]] fails due to outliers.
```python
from sklearn.preprocessing import RobustScaler
rb = RobustScaler()
X_train_scaled = rb.fit_transform(X_train)
```
Compare [[min-max-scaler]]. Part of [[feature-scaling]].

IQR is explained in [[iqr-method]].
