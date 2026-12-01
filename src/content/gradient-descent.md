---
id: gradient-descent
title: Gradient Descent
type: technique
prerequisites: []
related:
- learning-rate
- gradient-boosting
- log-loss
- logistic-regression
alsoRelevantTo: []
source: Day 6 lecture slides + handwritten notes
---

## Formula from handwritten notes
$$w_{new}=w_{old}-\alpha\frac{\partial L}{\partial w}$$
Alpha is the learning rate, gradient is the derivative of loss.

## Worked example
> ✦ Added by AI

Let $L(w)=(w-3)^2$, so $dL/dw=2(w-3)$. Start at w=5 with alpha=0.1.

| Step | Old w | Gradient | New w |
|---|---:|---:|---:|
| 1 | 5 | 4 | 4.6 |
| 2 | 4.6 | 3.2 | 4.28 |
| 3 | 4.28 | 2.56 | 4.024 |

The loss decreases toward the minimum at w=3. For multiple parameters use the gradient vector. This is distinct from fitting a new tree to negative gradients in [[gradient-boosting]]. Related loss example: [[log-loss]].
