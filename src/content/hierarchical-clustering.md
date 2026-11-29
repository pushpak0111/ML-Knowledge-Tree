---
id: hierarchical-clustering
title: "Hierarchical Clustering"
type: category
prerequisites: []
related: ["agglomerative-clustering", "dendrogram", "k-means"]
alsoRelevantTo: []
source: Day 2 notes
---

- Creates clusters of points **step by step**, from a single cluster to N clusters.
- Represented using a **dendrogram** graph: [[dendrogram]].
- Used for **descriptive analysis** of data.
- Huge memory requirement, too slow, and **cannot predict on new data**.

## Types
- **Agglomerative** (bottom-up): [[agglomerative-clustering]]
- **Divisive** (top-down)

Compare [[k-means]], which can predict on new data.
