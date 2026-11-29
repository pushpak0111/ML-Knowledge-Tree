---
id: silhouette-coefficient
title: "Silhouette Coefficient"
type: metric
prerequisites: []
related: ["wcss", "k-means"]
alsoRelevantTo: []
source: Day 2 notes
---

## Uses
- **a** = mean intra-cluster distance for each sample (**cohesion**): mean of distances between samples within the cluster.
- **b** = mean nearest-cluster distance for each sample (**separation**): mean of the distance between the sample and the nearest other cluster.

$$s = \frac{b - a}{\max(a, b)}$$

## Reading the value
- Best value is **1**, worst is **-1**.
- Values near **0** indicate overlapping clusters.
- **Negative** values generally indicate the sample is in the wrong cluster.
- It shows compactness, so the compactness of complex shapes cannot be represented properly.

## Code from your notebook
```python
from sklearn.metrics import silhouette_score
# X : X_test data,  labels : cluster numbers predicted by the algorithm
y_pred = mykmeans.predict(X_test)
silhouette_score(X_test, y_pred)
```

> ⚠ **Please check:** in your notebook `mykmeans` was last assigned inside the loop in [[choosing-k]], so this score is for the **last model (K = 10)**, not the K = 3 model. Re-create the K = 3 model first if you want its score.

See also [[wcss]] and [[k-means]].
