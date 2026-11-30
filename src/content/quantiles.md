---
id: quantiles
title: "Quantiles and Quartiles"
type: concept
prerequisites: []
related: ["iqr-method"]
alsoRelevantTo: []
source: Day 3 handwritten notes
---

From your handwritten notes: **quantiles divide the range 0–100 into parts.**

| Name | Split | Cut points |
|---|---|---|
| **Quartiles** | 4 parts | Q1 at 25, Q2 at 50, Q3 at 75 |
| **Quantile** (as in your page) | 100 divided into 100 parts, each part is a quantile | (these are also called percentiles) |

- **Q2 is the median.**
- IQR = Q3 − Q1 uses the first and third quartile: see [[iqr-method]].

```python
df['col'].quantile([0.25, 0.5, 0.75])    # Q1, median, Q3
```
