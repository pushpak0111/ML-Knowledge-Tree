---
id: choosing-k
title: "Choosing K: the Elbow Method"
type: technique
prerequisites: []
related: ["k-means", "wcss"]
alsoRelevantTo: []
source: Day 2 notebook + handwritten notes
---

**Elbow method to find the K value in k-means** (from your handwritten notes):
1. Try different values of K from 2 to 10.
2. Find the **inertia** for each ([[wcss]]).
3. Plot it.
4. Wherever there is a **clear elbow**, use that as K.

![Elbow graph](https://commons.wikimedia.org/wiki/Special:FilePath/DataClustering_ElbowCriterion.JPG)
*An elbow graph: the bend marks a good K. Image: Wikimedia Commons.*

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
Your Day 2 slide says the same thing in other words: K is difficult to find and is fixed after multiple trials. See [[k-means]].
