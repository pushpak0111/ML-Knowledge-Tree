---
id: log-loss
title: "Log Loss (Cross-Entropy)"
type: metric
prerequisites: []
related: ["roc-auc", "classification-threshold"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

## Definition
Log loss (**cross-entropy / logistic loss**) tells how well the classification model's **predicted probabilities match the actual class labels**, that is, how confident the model is in assigning a class. **Lower log loss = better predictions.**

- Log is taken to give **less penalty to less difference** and **more penalty to more difference.**
- The log of a probability goes from **−∞ (log 0) up to 0 (log 1).** So we take the **negative** log, and the final log loss is ≥ 0 (best = 0).

## Corrected probability
if y = 1 then p, else (y = 0) then (1 − p).

$$\text{log loss} = -\frac{1}{N}\sum_{i=1}^{N}\Big[\,y_i \log(p_i) + (1-y_i)\log(1-p_i)\Big]$$
p_i = probability of class 1, y_i = actual output (0 / 1). It equals the **average of the negative log of the corrected probabilities.**

## Worked example (your `log_loss_example.xlsx`, Excel LOG = base 10)
**Good classifier:** y = 0, 1, 0, 1, 1 with P = 0.1, 0.9, 0.01, 0.98, 0.89

| Sample | corrected p | log10(corrected p) |
|---|---|---|
| 1 | 0.90 | -0.0458 |
| 2 | 0.90 | -0.0458 |
| 3 | 0.99 | -0.0044 |
| 4 | 0.98 | -0.0088 |
| 5 | 0.89 | -0.0506 |

Log loss = −(1/5) · sum = **0.0311**

**Bad classifier:** y = 0, 1, 0, 1, 1 with P = 0.2, 0.9, 0.8, 0.51, 0.1

| Sample | corrected p | log10(corrected p) |
|---|---|---|
| 1 | 0.80 | -0.0969 |
| 2 | 0.90 | -0.0458 |
| 3 | 0.20 | -0.6990 |
| 4 | 0.51 | -0.2924 |
| 5 | 0.10 | -1.0000 |

Log loss = **0.4268**, much higher, so a worse classifier.

> The sheet's "corrected probability" for sample 1 of the good classifier shows 0.8, but 1 − 0.1 = 0.9, which is what I used.
> ✦ Added by AI: scikit-learn's `log_loss` uses the natural log, so the same two examples give 0.0715 (good) and 0.9828 (bad). The ranking is the same.

Part of [[classification-evaluation]].
