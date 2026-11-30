---
id: outlier-handling
title: "Outlier Handling in Preprocessing"
type: technique
prerequisites: []
related: ["outlier-detection", "test-data-preprocessing", "z-score-method", "iqr-method"]
alsoRelevantTo: []
source: Day 2 notes
---

Step 4 of [[data-preprocessing]]: **Outlier handling on Training Data ONLY (if required).**

Test data is never used to decide how to treat outliers. Methods that detect outliers are in [[outlier-detection]].

## Two ways to handle outliers (from your Day 3 notes)
1. **Remove outliers:** crossed out in your notes. *Data is lost, so it is not recommended.*
2. **Impute outliers:** replace the outlier with the **max or min valid value.**

How the valid limits are found:
- [[z-score-method]]: valid range is -3 to +3 on standardized data
- [[iqr-method]]: valid range is Q1 - 1.5·IQR to Q3 + 1.5·IQR

A complete run: [[ev-charging-case-study]].
