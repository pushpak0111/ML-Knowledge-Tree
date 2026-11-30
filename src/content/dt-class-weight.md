---
id: dt-class-weight
title: "class_weight"
type: technique
prerequisites: []
related: ["decision-tree"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

- In general **all classes are assigned the same weight.** The assumption is that the class labels in the training data are **balanced.**
- But in case of **imbalanced data** one class may have far fewer samples than the others (for example a 60% / 40% split of diabetes and non-diabetes). So we use class weights **to balance the imbalanced data.**

| Value | Meaning |
|---|---|
| **None** | all classes get the same weight |
| **"balanced"** | weights are taken from the training data (used for imbalanced data) |
| **dict** | user-given values |

Part of [[dt-parameters]].
