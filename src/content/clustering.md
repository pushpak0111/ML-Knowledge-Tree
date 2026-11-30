---
id: clustering
title: "Clustering (Cluster Analysis)"
type: category
prerequisites: []
related: ["clustering-algorithms", "clustering-evaluation", "outlier-detection"]
alsoRelevantTo: []
source: Day 1 + Day 2 notes
---

## The path of a clustering project
**Data** ([[eda]]) → **Preprocess** ([[data-preprocessing]]) → **Pick an algorithm** ([[clustering-algorithms]]) → **Evaluate** ([[clustering-evaluation]])

## Definition
- Grouping **similar objects** together. Example: group movies of similar theme.
- Find the points which are **outliers** / don't belong to any cluster.
- No need of labels / target values (no human intervention).
- Limited performance.
- Applications: segmentation of data, basic data analysis.

## Methods and what they are used for
| Method | Used for |
|---|---|
| [[k-means]] (and K mini batch) | Data segmentation |
| [[hierarchical-clustering]] (Agglomerative) | Descriptive analysis |
| [[dbscan]] | Limitedly used for outlier detection |
| Isolation Forest | Outlier detection (see [[outlier-detection]]) |

## How good is a clustering?
Group numbers are random, so evaluation is different from supervised learning: [[clustering-evaluation]].
