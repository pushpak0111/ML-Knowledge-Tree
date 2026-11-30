---
id: k-means
title: "K-Means Clustering"
type: algorithm
prerequisites: []
related: ["k-means-plus-plus", "choosing-k", "wcss", "silhouette-coefficient", "dbscan"]
alsoRelevantTo: []
source: Day 2 notes
---

## Definition
Creates **K clusters** based on the **Euclidean distance** between points. It aims at reducing **inertia / WCSS** ([[wcss]]). Every point is assigned one cluster number. Training and testing are possible: **unseen data can be assigned one of the learned clusters**. Used for segmentation of data.

![K-means convergence animation](https://commons.wikimedia.org/wiki/Special:FilePath/K-means_convergence.gif)
*The centroids move step by step until they stop changing. Image: Wikimedia Commons.*

## Training
**Input from user:** X_train (without Y / label / target) and **K**, the number of clusters.

1. Select K random points from data as centroids (smartly using [[k-means-plus-plus]]).
2. Find the distance of every point from every centroid: matrix of size n × k.
3. Based on the closest centroid, assign a cluster number to every point.
4. Calculate the NEW centroid of every cluster: with m points in a cluster,
   $$x_{1}^{centroid} = \frac{x_{1,1} + x_{1,2} + \dots + x_{1,m}}{m}$$
   and the same for x2, and so on.
5. If all new centroids equal the old centroids → **STOP**. Else go to step 2.

```mermaid
flowchart TD
  A["Pick K centroids"] --> B["Distance of every point to every centroid"]
  B --> C["Assign nearest centroid's cluster number"]
  C --> D["Compute new centroids"]
  D --> E{"Centroids unchanged?"}
  E -- "No" --> B
  E -- "Yes" --> F["Stop"]
```
> ✦ Added by AI (flowchart only; the steps are from your slide)

## Testing
For a new point / test data: find the distance from all centroids, assign the cluster of the closest centroid, and return the cluster number.

## Advantages
- Simple
- Humanly interpretable outputs

## Disadvantages
- Directly can't find outliers.
- Difficult to find the right K. *Solution:* fixed after multiple trials → [[choosing-k]].
- Requires huge memory. *Solution:* **K mini batch** algorithm, which processes k-means in small batches of points.

## Python from your notebook
```python
import pandas as pd
df = pd.read_csv("sample_1.csv")          # 300 rows, columns c1, c2
X = df.loc[:, ["c1", "c2"]]

from sklearn.model_selection import train_test_split
X_train, X_test = train_test_split(X, test_size=0.3, random_state=7)

from sklearn.cluster import KMeans
mykmeans = KMeans(3, random_state=7)
mykmeans.fit(X_train)
y_pred = mykmeans.predict(X_test)
```
Split logic: [[random-split]]. Evaluation: [[silhouette-coefficient]].

> ✦ Added by AI: k-means is distance-based, so the scale of the columns affects the result. See [[feature-scaling]].

## From your handwritten notes
- A calculation by hand: [[k-means-worked-example]]
- How to choose K (elbow method): [[choosing-k]]
- Fixed random results: [[random-state]]
- The 4 scikit-learn steps (import, instance, fit, predict): [[sklearn-workflow]]

Worked example: [[ev-charging-case-study]].
