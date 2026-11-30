---
id: classification-metrics
title: "Precision, Recall, F1 Score and Accuracy"
type: metric
prerequisites: []
related: ["confusion-matrix", "classification-report"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

$$\text{Recall} = \frac{TP}{TP+FN} \qquad \text{Precision} = \frac{TP}{TP+FP}$$
$$F1 = \frac{2 \times \text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}} \qquad \text{Accuracy} = \frac{TP+TN}{\text{total samples}}$$

- **Recall** accounts for **false negatives (Type 2 error):** more false negatives → less recall.
- **Precision** accounts for **false positives (Type 1 error):** more false positives → less precision.
- **F1 score:** 2 × precision × recall / (precision + recall), ranging from **0 to 1.**
- **Accuracy:** the basic measure.

## Which error is dangerous?
- **Legal domain:** Type 1 (false positive) is dangerous.
- **Medical domain:** Type 2 (false negative) is dangerous.

> ✦ Added by AI: for the example in [[confusion-matrix]] (TP = 2, TN = 3, FP = 1, FN = 2): recall = 2/4 = 0.5, precision = 2/3 ≈ 0.67, F1 ≈ 0.57, accuracy = 5/8 = 0.625.

Printing them all at once: [[classification-report]]. Part of [[classification-evaluation]].
