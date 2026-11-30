---
id: feature-scaling
title: "Feature Scaling (Normalize / Standardize)"
type: category
prerequisites: []
related: ["standard-scaler", "min-max-scaler", "robust-scaler", "k-means", "dbscan", "test-data-preprocessing"]
alsoRelevantTo: []
source: Day 2 slides + handwritten notes
---

## Definition
Step 6 of [[data-preprocessing]]: **Normalize / Standardize the numeric columns.**

Why: columns live on very different scales. Your example: **Age 0–100** and **Salary 40K to 2 lakhs**. After standardizing, every column has mean = 0 and std dev = 1.

## Three scalers from your handwritten notes
| # | Scaler | Formula | Notes |
|---|---|---|---|
| 1 | [[standard-scaler]] (Z-score) | $x_{new}=\dfrac{x_{old}-\mu}{\sigma}$ | mean = 0, std dev = 1; fails when outliers occur |
| 2 | [[min-max-scaler]] | $x_{new}=\dfrac{x-x_{min}}{x_{max}-x_{min}}$ | values between 0 and 1; used in image processing |
| 3 | [[robust-scaler]] | $x_{new}=\dfrac{x_{old}-\text{median}}{\text{IQR}}$ | uses median and IQR |

## Where scaling matters
- [[dbscan]]: your slide says the data should be standardized or scaled so that parameters are easier to tune.
- Distance-based methods such as [[k-means]] (see the note there).
- Apply the scaler learned on training data to test data: [[test-data-preprocessing]].

## Used by PCA
[[pca]] assumes the data is standardized. Standardized values also drive the [[z-score-method]] for outliers.
