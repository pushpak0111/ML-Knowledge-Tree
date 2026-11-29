---
id: one-hot-encoding
title: "One-Hot Encoding"
type: technique
prerequisites: []
related: ["label-encoding"]
alsoRelevantTo: []
source: Day 2 notes
---

Used for **nominal** columns, where categories have no order.

```python
df_ohe = pd.get_dummies(df)
df_ohe.shape, df.shape      # more columns after encoding
df_ohe.columns
df_ohe.dtypes
```

Compare [[label-encoding]] for ordinal columns. Back to [[encoding-categorical-features]].
