---
id: encoding-categorical-features
title: "Encoding Categorical Features"
type: category
prerequisites: []
related: ["label-encoding", "one-hot-encoding"]
alsoRelevantTo: []
source: Day 2 notes
---

## Why
Models work on numbers, so string columns must be converted to numbers.

| Column kind | Method |
|---|---|
| ordinal (has an order) | [[label-encoding]] |
| nominal (no order) | [[one-hot-encoding]] (dummy variables) |

Find the string columns first:
```python
obj_cols = df.select_dtypes(include="object").columns
```
Decide ordinal vs nominal during [[unique-value-analysis]]. Part of [[data-preprocessing]].
