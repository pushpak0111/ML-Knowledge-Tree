---
id: dbscan
title: "DBSCAN"
type: algorithm
prerequisites: []
related: ["dbscan-choosing-eps", "feature-scaling", "k-means", "outlier-detection"]
alsoRelevantTo: []
source: Day 2 notes
---

## Definition
**D**ensity-**B**ased **S**patial **C**lustering of **A**pplications with **N**oise. Uses **eps** and **min_samples** to decide the density.

![DBSCAN core, border and noise points](https://commons.wikimedia.org/wiki/Special:FilePath/DBSCAN-Illustration.svg)
*Core points, border points and noise points. Image: Wikimedia Commons.*

## Advantages
- Doesn't require the number of clusters at the beginning.
- Can cluster even complex shapes.
- Robust in detecting outliers.

## Disadvantages
- Can't predict on new data.
- Requires standardized or scaled data for ease in fine tuning parameters ([[feature-scaling]]).
- Slow and requires excessive memory.
- Tuning eps and min_samples requires expertise ([[dbscan-choosing-eps]]).

**Application:** limitedly used for finding outliers / anomalies in existing data ([[outlier-detection]]).

## Algorithm
1. Select a random point from the data.
2. Find all points at a distance less than **eps** (the *neighbors*). Count them.
3. If count ≥ min_samples → mark the point as a **core point**.
4. Else, check whether any neighbor is a core point. If yes → mark the point as a **boundary point**.
5. Else → mark the point as **noise / outlier**.
6. A boundary point gets the same cluster number as the core point in its neighborhood. A core point takes the cluster number of any neighbor that already has one, ELSE gets a new cluster number.
7. Select a not-visited point from the neighbors (if present), else a random unvisited point, and go to step 2.

```mermaid
flowchart TD
  P["Pick a point"] --> N["Count neighbors within eps"]
  N --> C{"count >= min_samples?"}
  C -- "Yes" --> CORE["Core point"]
  C -- "No" --> B{"Core point among neighbors?"}
  B -- "Yes" --> BD["Boundary point"]
  B -- "No" --> NZ["Noise / outlier"]
```
> ✦ Added by AI (flowchart only; the steps are from your slide)

## K-means vs DBSCAN
Your slide 21 compares the two on data shapes (complex / simple, with / without outliers) using a picture from scikit-learn; the text of that table is not readable from the file. Compare with [[k-means]].

Worked example with standardized data: [[ev-charging-case-study]].
