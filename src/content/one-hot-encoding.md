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

## From your handwritten notes (Dummy variables / One Hot Encoding)
**Step 1:** find the unique values, e.g. A, B, C.
**Step 2:** for every unique value create **one column**.

Example, column `dept_name` with values A, B, C, ... :

| dept_name | A | B | C |
|---|---|---|---|
| A | 1 | 0 | 0 |
| B | 0 | 1 | 0 |
| C | 0 | 0 | 1 |
| B | 0 | 1 | 0 |
| C | 0 | 0 | 1 |

