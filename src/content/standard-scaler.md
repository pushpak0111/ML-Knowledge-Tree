---
id: standard-scaler
title: "Standard Scaler (Z-Score)"
type: technique
prerequisites: []
related: ["min-max-scaler", "robust-scaler"]
alsoRelevantTo: []
source: Day 2 notebook + handwritten notes
---

**Z-score or standard scaler.**

$$x_{new} = \frac{x_{old} - \mu}{\sigma}$$

- After scaling, **mean = 0** and **std dev = 1** (for example for both Age 0–100 and Salary 40K–2 lakhs).
- **Fails when outliers occur** (written next to the formula in your notes).

## Code from your notebook
```python
# manual
df_ohe.loc[:, cont_columns] = (df_ohe.loc[:, cont_columns] - df_ohe.loc[:, cont_columns].mean()) / df_ohe.loc[:, cont_columns].std()

# scikit-learn
from sklearn.preprocessing import StandardScaler
sc = StandardScaler()
df_ohe.loc[:, cont_columns] = sc.fit_transform(df_ohe.loc[:, cont_columns])
```
Compare [[min-max-scaler]] and [[robust-scaler]]. Part of [[feature-scaling]].

The same z-score is used to find outliers: [[z-score-method]].
