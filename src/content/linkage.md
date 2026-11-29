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

## From your handwritten notes
A page on linkage has a drawing of two clusters C1 and C2: after merging, **find the centroid and the distance of every point from that centroid**, because "we are about to find the closeness between these two clusters".

scikit-learn offers four linkage options: ward, complete, average and single (there is no separate "hard" linkage). This drawing, which finds the centroid after merging two clusters and then the distances from it, is the **Ward** rule from the table above.
