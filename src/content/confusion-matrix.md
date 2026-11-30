---
id: confusion-matrix
title: "Confusion Matrix"
type: metric
prerequisites: []
related: ["classification-metrics"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

- **X axis:** predicted labels / values. **Y axis:** actual labels / values.
- Your sketch of the 2×2 grid: rows 0 and 1 (actual), columns 0 and 1 (predicted): **True Neg, False +ve / False neg, True +ve.**

![Confusion matrix](https://commons.wikimedia.org/wiki/Special:FilePath/Confusion_matrix.png)
*Image: Wikimedia Commons.*

- **True Positive:** Y_actual == 1 and Y_predicted == 1
- **True Negative:** Y_actual == 0 and Y_predicted == 0
- **False Positive** (**Type 1 error**): Y_actual == 0 and Y_predicted == 1
- **False Negative** (**Type 2 error**): Y_actual == 1 and Y_predicted == 0

## Example (binary classification)
Y_actual = [0, 0, 0, 0, 1, 1, 1, 1]; Y_predicted = [1, 0, 0, 0, 0, 1, 0, 1]. Element by element: FP, TN, TN, TN, FN, TP, FN, TP.

> ✦ Added by AI: so **TP = 2, TN = 3, FP = 1, FN = 2.**
```python
from sklearn.metrics import confusion_matrix
confusion_matrix([0,0,0,0,1,1,1,1], [1,0,0,0,0,1,0,1])    # rows: 3 1 and 2 2
```

## Multi-class
A **normalized confusion matrix** gives a better understanding in multi-class classification: which classes are detected and which are not.

Next: [[classification-metrics]]. Part of [[classification-evaluation]].
