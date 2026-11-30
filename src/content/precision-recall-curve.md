---
id: precision-recall-curve
title: "Precision-Recall Curve and Average Precision"
type: metric
prerequisites: []
related: ["roc-auc", "classification-metrics"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

- A **graph of various precision and recall values for different thresholds.**
- **Average precision score** = the **AUC (area under the curve) of the precision-recall curve.**
- **Usage:** the PRC and average precision are used when the **dataset is imbalanced**, and for **non-steady classifiers**, because their labels are changing.
- **Best:** the top-right corner (recall = 1 and precision = 1).

![Precision and recall](https://commons.wikimedia.org/wiki/Special:FilePath/Precisionrecall.svg)
*Precision and recall at a glance. Image: Wikimedia Commons.*

Compare [[roc-auc]] (balanced data). Formulas: [[classification-metrics]]. Part of [[classification-evaluation]].
