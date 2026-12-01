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
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Gradient descent minimizes an objective by changing parameters in the opposite direction of its gradient. In the handwritten notes, alpha is the learning rate and the gradient is the derivative of loss with respect to weight.

$$w_{new}=w_{old}-\alpha\frac{\partial L}{\partial w}$$

## Intuition
Imagine standing on a hill in fog. The slope tells you which direction rises fastest; moving in the opposite direction takes you downhill. The step size controls how far you move.

> ✦ Added by AI — mathematical derivation, numerical example and code.

## Worked example
Let $L(w)=(w-3)^2$. Then $dL/dw=2(w-3)$. Start at w=0 and alpha=0.1.

| Iteration | Old w | Gradient | New w | New loss |
|---|---:|---:|---:|---:|
| 1 | 0 | -6 | 0.6 | 5.76 |
| 2 | 0.6 | -4.8 | 1.08 | 3.6864 |
| 3 | 1.08 | -3.84 | 1.464 | 2.359296 |

The minimum is w=3. A negative gradient increases w because we subtract a negative number.

```mermaid
flowchart TD
 A[Initialize parameters] --> B[Compute predictions]
 B --> C[Calculate loss and gradient]
 C --> D[Update parameters]
 D --> E{Stopping criterion met?}
 E -- No --> B
 E -- Yes --> F[Return parameters]
```

## Multiple parameters and variants
For a vector of weights, $\mathbf w\leftarrow\mathbf w-\alpha\nabla L(\mathbf w)$. Batch gradient descent uses all training rows; stochastic uses one at a time; mini-batch uses a subset. The derivative is not simply the error in general. It depends on the loss and model.

## Python from scratch

```python
w = 0.0
alpha = 0.1
for step in range(50):
    grad = 2*(w-3)
    w -= alpha*grad
    if step % 10 == 0:
        print(step, w, (w-3)**2)
```

## Relationship to machine learning
[[logistic-regression]] can optimize [[log-loss]] through numerical methods. [[gradient-boosting]] applies the negative-gradient idea in function space by adding learners, rather than necessarily updating a vector of tree weights using this equation.

## Pitfalls and interview questions
A large step can overshoot; a tiny step can be slow. Nonconvex objectives may have stationary points that are not global minima. Feature scaling can help optimization. **What happens when gradient is zero?** This update makes no change. **Is loss the same as gradient?** No; gradient describes its rate of change.

## References
- Day 6 handwritten gradient update.
- [Gradient boosting overview](https://scikit-learn.org/stable/modules/ensemble.html#gradient-boosting)
