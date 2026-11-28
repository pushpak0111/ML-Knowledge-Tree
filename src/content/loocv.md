---
id: loocv
title: "Leave One Out Cross Validation (LOOCV)"
type: technique
prerequisites: []
related: ["k-fold"]
alsoRelevantTo: []
source: Day 1 notes
---

## How it works
Each sample is used **once as the test set**, while the remaining samples form the training set. **Number of iterations = number of rows.**

**Example:** 100 rows → iteration 1: one row is test, 99 are training; and so on for **100 iterations**.

## Limitation
Because the number of test sets equals the number of samples, this method can be **very costly**. For large datasets favour [[k-fold]], Stratified KFold or [[shuffle-split]].
