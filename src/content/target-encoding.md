---
id: target-encoding
title: "Target Encoding"
type: technique
prerequisites: []
related: ["label-encoding", "one-hot-encoding"]
alsoRelevantTo: []
source: Day 2 handwritten notes
---

From your handwritten notes: **convert a column into numbers based on its target ranges / values.**

> ✦ Added by AI
> A common form: replace each category with the **average of the target** for that category. Learn these averages from **training data only**, as with every preprocessing step ([[test-data-preprocessing]]). Otherwise information from the target leaks into the features.

Compare [[label-encoding]] and [[one-hot-encoding]]. Part of [[encoding-categorical-features]].
