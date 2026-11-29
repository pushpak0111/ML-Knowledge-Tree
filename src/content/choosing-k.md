---
id: choosing-k
title: "Choosing K (Trying Multiple Values)"
type: technique
prerequisites: []
related: ["k-means", "wcss"]
alsoRelevantTo: []
source: Day 2 notes
---

Your slide: K is difficult to find; the solution is to **fix it after multiple trials**.

## Code from your notebook
```python
inertia_values = []
for k in range(2, 11):
    mykmeans = KMeans(k, random_state=7)
    mykmeans.fit(X_train)
    inertia_values.append(mykmeans.inertia_)

import matplotlib.pyplot as plt
plt.plot(list(range(2, 11)), inertia_values)
```

> ✦ Added by AI
> Inertia always falls as K grows. Look for the point where the curve bends (the "elbow") and the drop becomes small. Inertia is the same quantity as [[wcss]].
