---
id: dendrogram
title: "Dendrogram"
type: concept
prerequisites: []
related: ["agglomerative-clustering"]
alsoRelevantTo: []
source: Day 2 notes
---

The graph produced by [[agglomerative-clustering]] (your slides show it as pictures).

![Dendrogram example](https://commons.wikimedia.org/wiki/Special:FilePath/Complete_linkage_Dendrogram_5S_data.svg)
*A dendrogram: the tree of merges. Image: Wikimedia Commons.*

## How to find the number of clusters from a dendrogram
1. Locate the **largest vertical difference** between nodes.
2. In the middle, pass a **horizontal line**.
3. Count the number of vertical lines intersecting it: that is the optimal number of clusters.
