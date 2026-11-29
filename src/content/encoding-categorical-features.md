---
id: encoding-categorical-features
title: "Encoding Categorical Features"
type: category
prerequisites: []
related: ["label-encoding", "one-hot-encoding", "target-encoding"]
alsoRelevantTo: []
source: Day 2 slides + handwritten notes
---

## Definition
**Encoding = converting categorical values into numbers.** Models work on numbers, so string columns must be converted.

## Two kinds of categorical data
| Kind | Meaning | Examples (from your notes) | Method |
|---|---|---|---|
| **Nominal** | identity only, no order | dept_name, gender, blood type, city_name | [[one-hot-encoding]] (dummy variables) |
| **Ordinal** | an **order is there** | education level, ratings | [[label-encoding]] |

Another method from your notes: [[target-encoding]].

Find the string columns first:
```python
obj_cols = df.select_dtypes(include="object").columns
```
Decide ordinal vs nominal during [[unique-value-analysis]]. Part of [[data-preprocessing]].
