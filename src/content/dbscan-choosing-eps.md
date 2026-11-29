---
id: dbscan-choosing-eps
title: "DBSCAN: Finding the Right eps (Knee Method)"
type: technique
prerequisites: []
related: ["dbscan"]
alsoRelevantTo: []
source: Day 2 notes
---

**Knee method** for choosing eps in [[dbscan]]:
1. Calculate the distance of the closest neighbor from every point (using the NearestNeighbours algorithm).
2. Sort the values.
3. Plot them.
4. Find the **knee**, where there is a sharp change. After that, the distance values suddenly grow, meaning the points start to become scattered.
