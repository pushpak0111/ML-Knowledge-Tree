---
id: dt-advantages-disadvantages
title: "Decision Tree: Advantages and Disadvantages"
type: concept
prerequisites: []
related: ["overfitting", "feature-scaling", "cart-regression"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

## Advantages
1. **Easy to understand** for humans, explainable.
2. **Data scaling is not required** ([[feature-scaling]]). It is robust to different variables having different ranges of values, and the features need not be normally distributed.
3. Provides **feature importance**, so it can be used for **feature selection** in classification or regression ([[select-from-model]]).
4. Can create **non-linear boundaries** easily.

## Disadvantages
1. **Easy to overfit.** *Solution:* ensemble learning, regularization ([[overfitting]]).
2. **Slow when the number of features is high** (splitting takes time when features are many).
3. In **regression** a tree can **never predict a value beyond the range** it was trained on, because the mean lies only between that range ([[cart-regression]]). Even after ensemble learning this problem persists.
4. **Trees can have high depth**, because CART does only binary splits.

Part of [[decision-tree]].
