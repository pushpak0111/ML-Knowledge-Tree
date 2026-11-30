---
id: svm-kernel-example
title: "SVM Kernel Example: Similarity Matrix"
type: technique
prerequisites: []
related: ["svm", "kernel-functions", "kernel-trick"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

From your handwritten notes and `kernel_example.xlsx`: **we are going to find the similarity (kernel matrix) of each point to every other point.**

## Data
| Point | x1 | x2 | Y |
|---|---|---|---|
| 1 | 9 | 10 | 0 |
| 2 | 12 | 12 | 1 |
| 3 | 12 | 13 | 1 |
| 4 | 12 | 5 | 0 |
| 5 | 13 | 11 | 1 |
| 6 | 13 | 12 | 1 |
| 7 | 16 | 16 | 0 |

## Step 1: RBF similarity matrix
Your sheet calculates `EXP(-SQRT((x1_a − x1_b)² + (x2_a − x2_b)²))`, that is e^(−distance). (The standard RBF kernel squares the distance and uses a gamma, see [[kernel-functions]].)

| Point | 1 | 2 | 3 | 4 | 5 | 6 | 7 | Y |
|---|---|---|---|---|---|---|---|---|
| **1** | 1.00 | 0.03 | 0.01 | 0.00 | 0.02 | 0.01 | 0.00 | 0 |
| **2** | 0.03 | 1.00 | 0.37 | 0.00 | 0.24 | 0.37 | 0.00 | 1 |
| **3** | 0.01 | 0.37 | 1.00 | 0.00 | 0.11 | 0.24 | 0.01 | 1 |
| **4** | 0.00 | 0.00 | 0.00 | 1.00 | 0.00 | 0.00 | 0.00 | 0 |
| **5** | 0.02 | 0.24 | 0.11 | 0.00 | 1.00 | 0.37 | 0.00 | 1 |
| **6** | 0.01 | 0.37 | 0.24 | 0.00 | 0.37 | 1.00 | 0.01 | 1 |
| **7** | 0.00 | 0.00 | 0.01 | 0.00 | 0.00 | 0.01 | 1.00 | 0 |

## Step 2: find the pattern
By the pattern we can see that **points 2, 3, 5 and 6 are close to each other** (their similarities are high, about 0.6 to 0.9), and these are exactly the points with Y = 1. Points 1, 4 and 7 are far from everything.

## Radial basis function / Gaussian kernel (your sketch)
Points of one class form a ring around the other class. Writing the points in polar form (x = R cos θ, y = R sin θ) the classes get a **linear boundary** in the new space. The kernel gives this transformation through similarities only ([[kernel-trick]]).

Part of [[svm]].
