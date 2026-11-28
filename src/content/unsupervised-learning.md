---
id: unsupervised-learning
title: "Unsupervised Learning"
type: category
prerequisites: []
related: ["supervised-learning", "clustering", "association-rule-learning", "outlier-detection"]
alsoRelevantTo: []
source: Day 1 notes
---

## Definition
In training, **no human intervention** is required. Only data is provided, with **no labels / expert opinions**.

```mermaid
flowchart LR
  A[Data only] --> M[Machine] --> G[Data grouping]
```
> ✦ Added by AI (diagram only)

## What it can do
- Groups similar patterns together → [[clustering]]
- Identifies non-regular / outlier patterns → [[outlier-detection]]
- Finds frequently occurring things → [[association-rule-learning]]
- Can also compress the input / de-noise the input

## Example training dataset: Customer data
custid · date · location · total_bill

## Key points
- Low efficiency.
- About **1% of products** use unsupervised learning.

## Compare
[[supervised-learning]] needs labels and is far more common in products.
