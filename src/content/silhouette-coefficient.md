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

Note: in the notebook, `mykmeans` was last assigned inside the loop in [[choosing-k]], so this score belongs to the last model (K = 10). Re-create the K = 3 model before scoring it.

See also [[wcss]] and [[k-means]].

![Silhouette plot example](https://commons.wikimedia.org/wiki/Special:FilePath/Iris_silhouette.svg)
*A silhouette plot: values near 1 mean well-separated clusters. Image: Wikimedia Commons.*

## From your handwritten notes
$$s = \frac{b - a}{\max(a, b)}$$
- **a → cohesion** (how close the points are within their own cluster)
- **b → separation** (how far the other cluster is)
- Drawing: cluster C1 has **more cohesion (a)** (points spread out); cluster C2 has **small cohesion (a)** (points tight around the centre).
- **So cohesion should be small and separation should be big.**
- **Best value = 1** (separation ↑, cohesion ↓). **Worst value = −1** (separation ↓, cohesion ↑).
- Circled: the silhouette score is **used for evaluation in unsupervised learning**.

In scikit-learn, **a** is the mean distance between a sample and the other points of its own cluster, and **b** is the mean distance between the sample and the points of the nearest other cluster. Your drawing shows these distances from the centroid, which is the same idea in a simplified form. The score is then averaged over all samples.
