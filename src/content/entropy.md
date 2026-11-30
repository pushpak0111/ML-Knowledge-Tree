---
id: entropy
title: "Entropy (Information Gain)"
type: metric
prerequisites: []
related: ["gini-index", "cart-classification"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

**Entropy** is the amount of information, the "element of surprise". It measures the impurity of a sample S. **Entropy is high when the results are unknown.**

$$\text{Entropy} = -\sum_{i=1}^{C} p_i \log_2 p_i$$
For two classes: Entropy(S) = −p₊ log₂ p₊ − p₋ log₂ p₋, where p₊ and p₋ are the proportions of positive and negative examples. **Minimum = 0, maximum = 1.**

## Information gain
- Entropy of the parent node: E(Parent)
- Entropy of a split on feature x1: E(x1) = (−T_c1·log T_c1 − T_c2·log T_c2)(n_T/n) + (−F_c1·log F_c1 − F_c2·log F_c2)(n_F/n)
- **Information Gain = E(Parent) − E(x1)**
- The working is very similar to the Gini index. The split with **maximum information gain (minimum entropy)** is selected.

## Gini index vs Entropy
| | [[gini-index]] | Entropy |
|---|---|---|
| Uses | square of probability | log of probability |
| Speed | fast | slow |
| Range | 0 to 0.5 | 0 to 1 |
| Usage | more used | less used |

**Both select almost similar features.** Part of [[cart-classification]].
