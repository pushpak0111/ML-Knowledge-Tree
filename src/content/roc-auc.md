---
id: roc-auc
title: "ROC Curve and AUC"
type: metric
prerequisites: []
related: ["precision-recall-curve", "classification-threshold"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

**ROC** = Receiver Operating Characteristic. **AUC** = Area Under the Curve of the ROC curve.

- The ROC curve is a graph of the **true positive rate (TPR)** against the **false positive rate (FPR)**, calculated for **various thresholds** (from 0.01 to 0.99) used by the classifier.
- **Ideal:** FPR = 0 and TPR = 1 (the curve hugs the top-left corner). **AUC = 1 → best case performance.**
- **ROC and AUC are used when the dataset is balanced.**

> ✦ Added by AI: TPR = TP / (TP + FN) (the same as recall) and FPR = FP / (FP + TN).

## Steps
1. Find the FPR and TPR of the data for each threshold.
2. Sort the graph according to FPR → we get the ROC curve.

## Steady and non-steady classifiers (your example)
Data (actual): 0, 1, 1, 0, 1

| Classifier 1 prob | label t = 0.5 | label t = 0.25 |
|---|---|---|
| 0.01 | 0 | 0 |
| 0.95 | 1 | 1 |
| 0.97 | 1 | 1 |
| 0.02 | 0 | 0 |
| 0.98 | 1 | 1 |

**Steady classifier:** labels don't change when the threshold changes.

| Classifier 2 prob | label t = 0.5 | label t = 0.25 |
|---|---|---|
| 0.2 | 0 | 0 |
| 0.87 | 1 | 1 |
| 0.6 | 1 | 1 |
| 0.3 | 0 | **1** |
| 0.8 | 1 | 1 |

**Non-steady classifier:** the label of the 4th sample changes (0.3) when the threshold moves from 0.5 to 0.25. For such classifiers use [[precision-recall-curve]].

See [[classification-threshold]]. Part of [[classification-evaluation]].
