---
id: classification-report
title: "Classification Report (Support, Macro and Weighted Average)"
type: metric
prerequisites: []
related: ["classification-metrics", "heart-disease-classification-practice"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

- **Support:** the number of samples of the class in the test data.
- **Macro average:** the simple average across all classes.
- **Weighted average:** based on the support; calculates the weighted average (**support ↑ → weightage ↑**).

## Output from your notebook (Logistic Regression on the heart disease data)
```python
from sklearn.metrics import classification_report
print(classification_report(Y_test, Y_pred_lr))
```
| class | precision | recall | f1-score | support |
|---|---|---|---|---|
| 0 | 0.81 | 0.76 | 0.79 | 46 |
| 1 | 0.74 | 0.79 | 0.77 | 39 |
| accuracy | | | 0.78 | 85 |
| macro avg | 0.78 | 0.78 | 0.78 | 85 |
| weighted avg | 0.78 | 0.78 | 0.78 | 85 |

Formulas: [[classification-metrics]]. Part of [[classification-evaluation]].
