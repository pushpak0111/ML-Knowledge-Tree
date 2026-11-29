---
id: agglomerative-clustering
title: "Agglomerative Clustering"
type: algorithm
prerequisites: []
related: ["linkage", "dendrogram"]
alsoRelevantTo: []
source: Day 2 notes
---

Also known as **Agglomerative Nesting**.

## Algorithm
1. Every point is considered as one cluster.
2. Calculate the closeness between all pairs of clusters ([[linkage]]).
3. For each cluster find the closest cluster.
4. Merge the closest clusters.
5. Stop when only **ONE** cluster remains.

Shown graphically, this creates a [[dendrogram]]. Part of [[hierarchical-clustering]].
