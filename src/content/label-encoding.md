---
id: label-encoding
title: "Label Encoding"
type: technique
prerequisites: []
related: ["one-hot-encoding"]
alsoRelevantTo: []
source: Day 2 notes
---

Used for **ordinal** columns, where the order matters.

```python
label_map = {'BusinessTravel': {'Travel_Rarely': 1,
                                'Travel_Frequently': 2,
                                'Non-Travel': 0}}
df.replace(label_map, inplace=True)
df['BusinessTravel'].unique()
```

Compare [[one-hot-encoding]] for nominal columns. Back to [[encoding-categorical-features]].

## From your handwritten notes
**Ordinal** data (order is there): grades **A+ → 2, A → 1, B → 0**.

A second example in your notes, a Grade column with the names Ramu, Pushpak, Raj: A+, A+, B, C are encoded as **2, 2, 1, 0**.

The key and the data example are two separate examples: the key maps A+, A, B to 2, 1, 0, while the Grade column example uses its own mapping (A+ = 2, B = 1, C = 0). What matters is that the numbers **keep the order** of the grades.
