---
id: linkage
title: "Linkage (Closeness Between Clusters)"
type: technique
prerequisites: []
related: ["agglomerative-clustering"]
alsoRelevantTo: []
source: Day 2 notes
---

How do we find closeness between clusters in [[agglomerative-clustering]]? Using **linkage distance**.

| Linkage | Rule |
|---|---|
| **Single** | minimum of the distances between any two points of the two clusters |
| **Complete (max)** | maximum of the distances between any two points of the two clusters |
| **Average** | average of the distances between all points of the two clusters |
| **Ward** | first calculate the new centroid after merging two clusters, then the sum of squares of the distance of each point from the centroid; the pair with the **minimum** sum of squares is merged |
