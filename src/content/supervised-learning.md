---
id: supervised-learning
title: "Supervised Learning"
type: category
prerequisites: []
related: ["unsupervised-learning", "regression", "classification"]
alsoRelevantTo: []
source: Day 1 notes
---

## Definition
In training, **human intervention is required**. The training dataset has **features** (input data) and **labels** (expert opinion). The machine learns the **mapping between input and labels**.

```mermaid
flowchart LR
  A[Input features] --> M[Machine]
  L[Labels / expert opinion] --> M
  M --> P[Learned mapping]
```
> ✦ Added by AI (diagram only)

## Example training dataset: Employee data
- satisfaction_level (1–5)
- number of projects
- average_monthly_hours
- promotion (Y/N)
- salary
- **Attrition (left job) (Y/N)** ← the label

Your file `Employee_attrition.csv` follows this idea: 1,470 rows × 35 columns, target column `Attrition` (Yes/No).

## Key points
- Needs labels / expert opinion for the training data.
- High efficiency.
- About **99% of products use supervised learning**.

## Tasks in supervised learning
- Predict a number → [[regression]]
- Predict a label → [[classification]]
- Predict future values → [[forecasting]]
- Recommend options → [[recommendation-systems]]
- Sub-part tagging → [[subgroup-discovery]]

## Compare
[[unsupervised-learning]] needs no labels. Both can be improved with [[improving-model-performance]].

Tree-based method (classification and regression): [[decision-tree]].

Basic supervised models: [[logistic-regression]], [[naive-bayes]], [[svm]], [[knn]], [[decision-tree]]. Judging them: [[classification-evaluation]].
