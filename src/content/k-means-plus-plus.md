---
id: k-means-plus-plus
title: "K-Means++ (Choosing Initial Points)"
type: technique
prerequisites: []
related: ["k-means"]
alsoRelevantTo: []
source: Day 2 notes
---

Extra topic from your slide: choosing the initial points / seeds for [[k-means]]. Assume there are n points in the data.

1. Select the **first centroid randomly** from the n points (uniform distribution).
2. Calculate the distance of all remaining points from all selected centroids. Take the distance from the closest centroid as **d**.
3. Select the **next centroid** from the remaining points based on probability (probability = d²). So a higher d means a higher chance of the point being selected.
4. Repeat steps 2 and 3 until K centroids are selected.
