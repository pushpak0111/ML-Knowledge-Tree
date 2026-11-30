---
id: sigmoid-function
title: "Sigmoid (Logistic) Function"
type: concept
prerequisites: []
related: ["logistic-regression", "softmax-function"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

$$Y = \text{sigmoid}(t) = \frac{1}{1+e^{-t}}$$

- **S-shaped curve.**
- **Output (y) is always between 0 and 1.**
- **Input (x) can be any value between −∞ and +∞.**
- Converts a real valued input into a binary decision or a probability.
- At the **threshold 0.5** the curve splits the classes: below it C1, above it C2 ([[classification-threshold]]).

Used at the end of [[logistic-regression]]. For many classes see [[softmax-function]].
