---
id: clustering-evaluation
title: "Clustering Evaluation"
type: category
prerequisites: []
related: ["silhouette-coefficient", "wcss"]
alsoRelevantTo: []
source: Day 2 notes
---

## Why it is harder
- Clustering algorithms group the data together.
- In training there is **no label** present.
- They assign group numbers **randomly**. A group number is not fixed, it is not like a class.
- The same algorithm at different times may give a different number to the same group, and two algorithms may give different numbers to the same group.
- So evaluating clustering is harder than supervised learning.

## Quality measures (don't require labels)
- [[silhouette-coefficient]]
- [[wcss]]
- Extra: Davies-Bouldin score and Calinski-Harabasz score (named in your slide only).

More ways to compare clusterings: [[clustering-comparison-metrics]]. Supervised metrics: [[classification-evaluation]] and [[regression-evaluation]].
