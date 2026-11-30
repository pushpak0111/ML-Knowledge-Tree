---
id: unsupervised-learning
title: "Unsupervised Learning"
type: category
prerequisites: []
related: ["supervised-learning", "clustering", "association-rule-learning", "outlier-detection", "dimensionality-reduction"]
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

## More from your Day 2 slides
- Doesn't require a label / target (Y). **Only features (X)** are required.
- It **requires training on training data**: find patterns in the training data, then use them to predict the pattern or group of test data.
- Can **generate new data** based on learnt patterns.
- Limited performance and prone to errors.
- Applications: analysis of data, finding similar groups / segments, fraud / outlier detection.

**Common Machine Learning tasks:** [[clustering]] · [[association-rule-learning]] · [[outlier-detection]]

**Common Deep Learning tasks:** data generation (generative networks), image generation, speech synthesis, text generation, language modelling, topic modelling.

## Terminology and recap (from your handwritten notes)
- No human intervention is required.
- Data is provided with **no labels / expert (human) opinion**.
- Similar patterns are grouped together; non-regular / **outlier** patterns are identified.
- A row is also called a **sample**, a **datapoint** or a **vector**.

## Day 3 addition
Unsupervised learning also covers [[dimensionality-reduction]] ([[pca]], [[kernel-pca]]).
