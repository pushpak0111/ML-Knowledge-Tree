---
id: logistic-regression
title: "Logistic Regression"
type: algorithm
prerequisites: []
related: ["sigmoid-function", "softmax-function", "multiclass-logistic-regression", "logistic-regression-parameters", "classification-threshold"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

## Definition (logit classifier / MaxEnt classifier)
- Used for **classification (binary and multi-class) ONLY.**
- Models the **linear relation between the independent variables** (input variables / features) to predict a **binary or categorical output.**
- The **output is a probability, between 0 and 1**: the probability that Y will be class 1.
- Target: **minimum loss**, so it finds the right coefficients by doing multiple iterations.

$$t = b_0 + b_1 X_1 + b_2 X_2 + \dots + b_n X_n \qquad Y = \text{sigmoid}(t) = \frac{1}{1+e^{-t}}$$
b₀ is the **intercept (y-intercept)**, b₁ … bₙ are the **coefficients**, just like linear regression.

## How it learns (your example with X1, X2 and classes C1 / C2)
1. **Step 1:** draw a **random line** by taking random coefficients.
2. **Step 2:** if the loss is high, **adjust the coefficients.** (A line that mixes up the classes has the maximum loss; a line that separates them has the minimum loss.)
3. **Step 3:** repeat until we get the **minimum loss.**
4. After finding the min-cost line, apply the **sigmoid / logistic function** ([[sigmoid-function]]).

```mermaid
flowchart LR
  X["Input features X1 ... Xn"] --> T["t = b0 + b1X1 + ... + bnXn"]
  T --> S["sigmoid(t)"]
  S --> P["Probability 0 to 1"]
  P --> TH{"threshold 0.5"}
  TH -- "below" --> C1["Class 0"]
  TH -- "above" --> C2["Class 1"]
```
> ✦ Added by AI (flowchart only)

## More than two classes
[[softmax-function]] and [[multiclass-logistic-regression]]. Settings: [[logistic-regression-parameters]]. Deciding the class from the probability: [[classification-threshold]].

## Limitation
**Logistic regression can't address non-linear boundaries.** Your sketch: one class sits inside a ring formed by the other class, and a straight line can't separate them ("LR can't work here"). Use [[svm]] with a kernel or a [[decision-tree]] instead.

A practice run: [[heart-disease-classification-practice]].
