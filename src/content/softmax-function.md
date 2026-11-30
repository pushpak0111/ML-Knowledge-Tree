---
id: softmax-function
title: "Softmax Function (Multinomial)"
type: concept
prerequisites: []
related: ["sigmoid-function", "multiclass-logistic-regression"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

Basically it **finds probability.** The function is used to **normalize the probabilities so that the sum of all the probabilities = 1.**

$$\text{softmax}(P_i) = \frac{e^{P_i}}{\sum_{j=1}^{N} e^{P_j}} = \frac{e^{P_1}}{e^{P_1}+e^{P_2}+e^{P_3}}$$

## Example 1: P1 = 0.4, P2 = 0.7, P3 = 0.6
e^0.4 ≈ 1.4, e^0.7 ≈ 2.01, e^0.6 ≈ 1.8, and their sum ≈ 5.2.

| | e^P | softmax |
|---|---|---|
| P1 | 1.4 | 1.4 / 5.2 ≈ 0.27 |
| P2 | 2.01 | 2.01 / 5.2 ≈ **0.38** (belongs to this class) |
| P3 | 1.8 | 1.8 / 5.2 ≈ 0.34 |

One-hot encode the result → **[0, 1, 0]**, so class **C2** is predicted. At the end, using logistic regression, **the output is generated as 0 and 1 only.**

## Example 2: 5 classes
Assume e^xi for 5 classes: e_x = [0.12, 0.04, 0.45, 0.99, 0.23]. Divide every value by the sum (sum_e_x = 1.83): normalised_e_x = [0.12/1.83, 0.04/1.83, 0.45/1.83, 0.99/1.83, 0.23/1.83]. The class with e_x = 0.99 has the highest probability → **[0, 0, 0, 1, 0]**.

Used in the multinomial approach of [[multiclass-logistic-regression]]. Compare [[sigmoid-function]].
