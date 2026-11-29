---
id: wcss
title: "WCSS (Within Cluster Sum of Squares)"
type: metric
prerequisites: []
related: ["k-means", "choosing-k", "silhouette-coefficient"]
alsoRelevantTo: []
source: Day 2 notes
---

Take the **sum of the squares of the distance of every point in the cluster from its centroid**.

$$\text{WCSS} = \sum_{j=1}^{K} \sum_{x \in C_j} \lVert x - \mu_j \rVert^2$$
> ✦ Added by AI (formula written out; the slide describes it in words)

Also called **inertia**: it is what [[k-means]] tries to reduce and what `mykmeans.inertia_` returns in [[choosing-k]]. Compare [[silhouette-coefficient]].
