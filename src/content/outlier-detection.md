---
id: outlier-detection
title: "Outlier Detection"
type: category
prerequisites: []
related: ["clustering", "classification", "dbscan", "outlier-handling", "z-score-method", "iqr-method"]
alsoRelevantTo: []
source: Day 1 notes
---

## Definition
Find the **extreme values / outliers** in data. Also used for **fraud detection**.

- Your slide marks this as Unsupervised / Supervised.
- Can be treated as a [[classification]] or [[clustering]] task depending on the data.
- Algorithms mentioned: [[dbscan]] and **Isolation Forest** (used for outlier detection; your Day 2 slide only lists it).
- Outliers in preprocessing: [[outlier-handling]].

## From your Day 3 notes
- Outliers are **extreme values / anomalies / irregular patterns**.
- Outlier detection can be used for **preprocessing**.
- After handling outliers, the data can be **more fine-tuned**.

**Methods listed:** statistical methods → [[z-score-method]] and [[iqr-method]]; also [[dbscan]] and **Isolation Forest**.

**Two ways to handle outliers:** removing them (data is lost, so not recommended) or imputing them. Details in [[outlier-handling]].

## From your handwritten notes (Day 2 summary)
- Outlier detection is an **application of unsupervised learning**.
- Outlier = extreme values / anomaly / irregular pattern.
- **Ways to handle:** 1. Remove  2. Impute outliers (replace them with the min or max values). See [[outlier-handling]].
- **To detect outliers:** 1. Statistical methods: [[z-score-method]] and [[iqr-method]]  2. [[dbscan]]  3. Isolation Forest.
