---
id: wcss
title: "WCSS (Within Cluster Sum of Squares)"
type: metric
prerequisites: []
related: ["k-means", "choosing-k", "silhouette-coefficient"]
alsoRelevantTo: []
source: Day 2 slides + handwritten notes
---

**WCSS (inertia):** take the sum of the squares of the distance of every point in a cluster from its centroid.

$$\text{WCSS} = \sum_{i=1}^{K} \sum_{x_j \in c_i} \lVert x_j - \mu_i \rVert^2$$

Here K is the number of clusters, c_i is cluster i and μ_i is its centroid (your handwritten formula writes the outer limit as n).

It is what [[k-means]] tries to reduce and what `mykmeans.inertia_` returns in [[choosing-k]]. Compare [[silhouette-coefficient]].
