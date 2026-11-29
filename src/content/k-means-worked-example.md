---
id: k-means-worked-example
title: "K-Means: Worked Example by Hand"
type: technique
prerequisites: []
related: ["k-means"]
alsoRelevantTo: []
source: Day 2 handwritten notes
---

Worked example from your handwritten notes: 8 points with columns X1, X2 and **K = 3**.

**Starting centroids:** C1 = (2, 2), C2 = (1, 14), C3 = (4, 3).

## Step 1: distance of every point from every centroid, then assign the nearest
| Point | X1 | X2 | to C1 | to C2 | to C3 | Cluster |
|---|---|---|---|---|---|---|
| P1 | 2 | 2 | 0.00 | 12.04 | 2.24 | **C1** |
| P2 | 1 | 14 | 12.04 | 0.00 | 11.40 | **C2** |
| P3 | 10 | 7 | 9.43 | 11.40 | 7.21 | **C3** |
| P4 | 1 | 11 | 9.06 | 3.00 | 8.54 | **C2** |
| P5 | 3 | 4 | 2.24 | 10.20 | 1.41 | **C3** |
| P6 | 11 | 8 | 10.82 | 11.66 | 8.60 | **C3** |
| P7 | 4 | 3 | 2.24 | 11.40 | 0.00 | **C3** |
| P8 | 12 | 9 | 12.21 | 12.08 | 10.00 | **C3** |

> ✦ Added by AI: your notes show only a few distances (P2 → C1 = 12.04, P3 → C1 = 9.43, P4 → C1 = 9.05). The full table above is calculated with the Euclidean distance. The cluster numbers match the ones in your notes: 1, 2, 3, 2, 3, 3, 3, 3.

## Step 2: new centroids (mean of the points in each cluster)
- **C1:** (2/1, 2/1) = **(2, 2)**
- **C2:** x1 = (1 + 1)/2 = 1, x2 = (14 + 11)/2 = 12.5 → **(1, 12.5)**
- **C3:** x1 = (10 + 3 + 11 + 4 + 12)/5 = **8**, x2 = (7 + 4 + 8 + 3 + 9)/5 = 31/5 = **6.2**

Your page rounds this to 6. The exact value is 31/5 = 6.2.

Next you would repeat the distance step with the new centroids until the centroids stop changing. See the algorithm in [[k-means]].
