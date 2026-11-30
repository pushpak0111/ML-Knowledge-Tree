---
id: cart
title: "CART (Classification And Regression Trees)"
type: algorithm
prerequisites: []
related: ["cart-classification", "cart-regression", "gini-index", "entropy", "decision-tree"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

## Structure
- CART creates a **binary tree**: every node can have a maximum of **2 branches only** (TRUE and FALSE).
- Every **internal node is a splitting condition on one feature**; it splits all the rows currently present into two parts.
- **Continuous feature:** binary split using a numeric condition. **Categorical feature:** binary split too.
- **Leaf nodes have the prediction or decision class** (leaf nodes don't have a condition).
- The **same feature can repeat** in nodes. This allows **non-linear boundaries**.

## Algorithm: recursive binary splitting
- At every step, CART divides the currently available rows in two parts in a way that the **cost is minimized** (**greedy** approach). This is called **recursive binary splitting**.
- At every step **all input features and all their possible values are lined up** and all possible split points are tried out. Every time we check all the columns and choose the best feature at that particular time.
- The split feature and value which give the **minimum cost** are selected.
- Splitting stops ideally when a part has all rows with the same output class, or only one row is present.

## Cost function
| For | Cost |
|---|---|
| Classification | [[gini-index]] / [[entropy]] |
| Regression | sum of squared error ([[cart-regression]]) |

## Stopping criteria
- **Ideal:** all rows in the part have the same class OR only 1 row.
- **Actual:** the `min_samples_leaf` parameter makes CART stop splitting when the number of rows is below the given minimum ([[dt-min-samples-leaf]]).

## Two uses
[[cart-classification]] and [[cart-regression]]. Part of [[decision-tree]].
