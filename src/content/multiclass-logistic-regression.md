---
id: multiclass-logistic-regression
title: "Logistic Regression for Multi-class"
type: technique
prerequisites: []
related: ["softmax-function", "sigmoid-function", "logistic-regression-parameters"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

## 1. Softmax / multinomial function
- Creates **n equations for n classes** and is **fast and non-iterative** (per your notes).
- Example with 3 classes (X1, X2, y = 0, 1, 2): for class i, x_i = Sig(b₀ᵢ + b₁ᵢ·X1 + b₂ᵢ·X2), then
  P(y = i) = e^(x_i) / Σ e^(x_j), the sum of e^(value) of all classes ([[softmax-function]]).

## 2. OVR: One-vs-Rest
- For every class, draw a boundary separating **that class from the rest.** With classes C1 to C4, **4 boundaries are created.**
- The **area between boundaries is divided equally** (it is ambiguous which class it belongs to).
- OVR creates **n equations / models** (n = number of classes). It is **iterative, so slow.**

## How it is computed
- Number of lines = number of sigmoid functions (one per class): l₁ = b₀₁ + b₁₁x₁ + b₂₁x₂, l₂ = b₀₂ + b₁₂x₁ + b₂₂x₂, l₃ = b₀₃ + b₁₃x₁ + b₂₃x₂.
- Y₁ = σ(l₁), Y₂ = σ(l₂), Y₃ = σ(l₃)  ([[sigmoid-function]])
- C₁ = softmax(Y₁), C₂ = softmax(Y₂), C₃ = softmax(Y₃). **The highest value gives the class.**

## In scikit-learn (your slide)
`multinomial` is supported by all solvers except `liblinear`. `ovr` is deprecated now (the one-vs-rest strategy supported by the `liblinear` solver). See [[logistic-regression-parameters]]. Part of [[logistic-regression]].
