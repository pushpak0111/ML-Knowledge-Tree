---
id: feature-scaling
title: "Feature Scaling (Normalize / Standardize)"
type: technique
prerequisites: []
related: ["k-means", "dbscan", "test-data-preprocessing"]
alsoRelevantTo: []
source: Day 2 notes
---

## Definition
Step 6 of [[data-preprocessing]]: **Normalize / Standardize the numeric columns.**

## Standardization
$$z = \frac{x - \text{mean}}{\text{std}}$$
> ✦ Added by AI (formula written out; your notebook computes exactly this)

## Code from your notebook
```python
# manual: (x - mean) / std on the continuous columns
cont_columns = df_ohe.columns[df_ohe.nunique() > 15]
df_ohe.loc[:, cont_columns] = (df_ohe.loc[:, cont_columns] - df_ohe.loc[:, cont_columns].mean()) / df_ohe.loc[:, cont_columns].std()

# same thing with scikit-learn
from sklearn.preprocessing import StandardScaler
sc = StandardScaler()
df_ohe.loc[:, cont_columns] = sc.fit_transform(df_ohe.loc[:, cont_columns])
df_ohe.loc[:, cont_columns].mean()     # ~ 0
```

## Where scaling matters
- [[dbscan]]: your slide says the data should be standardized or scaled so that parameters are easier to tune.
- Distance-based methods such as [[k-means]] (see the note there).
- Apply the scaler learned on training data to test data: [[test-data-preprocessing]].
