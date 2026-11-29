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
