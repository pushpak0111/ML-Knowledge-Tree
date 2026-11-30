---
id: clustering-comparison-metrics
title: "Comparing Clusterings: MI, ARI, Homogeneity, Completeness, V-measure"
type: metric
prerequisites: []
related: ["clustering-evaluation", "silhouette-coefficient"]
alsoRelevantTo: []
source: Day 5 slides
---

## Compare two clustering strategies
- **Mutual Information (MI):** the information shared by two clusterings (for example the true clustering and the current one).
- **Adjusted Mutual Information (AMI):** MI adjusted for chance (different combinations).
- **Rand Index (RI):** measures the similarity between two clusterings.
- **Adjusted Rand Index (ARI):** RI adjusted for chance.

![Adjusted Rand index example](https://commons.wikimedia.org/wiki/Special:FilePath/Example_for_Adjusted_Rand_index.svg)
*Image: Wikimedia Commons.*

**Example from your slide:** ClustAlgo1 = [1,1,1,2,2], ClustAlgo2 = [2,1,2,1,1]. Compared directly only **1 label matches exactly.** For the adjusted version, adjust the cluster numbers for the maximum match: switching 1 and 2 in ClustAlgo2 gives [1,2,1,2,2], and now **4 labels match**: 4/5 = **0.8 match.**

## When labels are available
- **Homogeneity:** a clustering is homogeneous if all of its clusters contain only data points that are members of a single label from the actual data.
- **Completeness:** all the data points that are members of a given class are elements of the same cluster.
- **V-measure:** the harmonic mean of homogeneity and completeness; can also be used to compare two clustering algorithms.

Your slide's 6-sample example shows a case with high homogeneity but low completeness: the data of one class is split into two clusters. Part of [[clustering-evaluation]]. See also [[silhouette-coefficient]].
