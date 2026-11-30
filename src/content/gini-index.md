---
id: gini-index
title: "Gini Index (Gini Impurity)"
type: metric
prerequisites: []
related: ["entropy", "cart-classification"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

## Formula
- **Minimum value is 0, maximum value is 0.5** (for two classes).

$$GI = 1 - \sum_{j=1}^{C} p_j^2$$

C = number of classes, p_j = probability of a value in the j-th class. For binary classification: **GI = 1 − (p₁² + p₂²)**.

## Gini index for a split point
$$G = \Big(1-(T_{c1}^2+T_{c2}^2)\Big)\frac{n_T}{n} + \Big(1-(F_{c1}^2+F_{c2}^2)\Big)\frac{n_F}{n}$$
- T_c1, T_c2: portion of class 1 and 2 in the **True** part; n_T: samples in the True part
- F_c1, F_c2: portion of class 1 and 2 in the **False** part; n_F: samples in the False part
- n: total samples in the current node

## Worked example (from your notes)
| Gender (X1) | Marks (X2) | Result (Y) |
|---|---|---|
| 0 | 35 | 1 |
| 1 | 25 | 0 |
| 0 | 30 | 0 |
| 1 | 45 | 1 |

**Possible splits:** Gender has 1 split (0.5). Marks sorted (25, 30, 35, 45) have 3 splits at the mid-points **27.5, 32.5, 40** (the circled split points).

- **Gender 0.5:** True part (Gender ≤ 0.5): n_T = 2, T_c0 = 1/2, T_c1 = 1/2. False part: n_F = 2, F_c0 = 1/2, F_c1 = 1/2.
  G = (1 − 0.5)·(2/4) + (1 − 0.5)·(2/4) = **0.5**
- **Marks ≤ 27.5:** True part {25 → 0}: n_T = 1, T_c0 = 1, T_c1 = 0. False part {30, 35, 45}: n_F = 3, F_c0 = 1/3, F_c1 = 2/3.
  G = (1 − 1)·(1/4) + (1 − (1/9 + 4/9))·(3/4) = 0 + (4/9)(3/4) = **1/3**
- **Marks ≤ 32.5:** True part {25, 30} are both class 0, False part {35, 45} are both class 1. G = **0.0**

> ✦ Added by AI: Marks ≤ 40 gives G = 1/3 (True part {25, 30, 35}: (1 − (4/9 + 1/9))·(3/4) = 1/3; False part {45} is pure).

**Select the split with the minimum Gini index: Marks ≤ 32.5 (G = 0).** We calculate the cost on each split point and use the split point with the lowest cost as the condition.

## Gini vs Entropy
See the table in [[entropy]]. Part of [[cart-classification]].
