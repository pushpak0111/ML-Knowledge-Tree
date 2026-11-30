---
id: svm
title: "Support Vector Machine (SVM)"
type: algorithm
prerequisites: []
related: ["svm-parameters", "svm-kernel-example", "kernel-trick", "kernel-functions"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

## Definition (from your notes)
- Used **only for binary classification or regression.**
- Can handle **linear and non-linear boundaries.**
- **Goal:** find the decision boundary between two classes with the **maximum margin**, not only the minimum loss.

![SVM maximum margin](https://commons.wikimedia.org/wiki/Special:FilePath/SVM_margin.png)
*The boundary with the largest margin; the points touching the margin are the support vectors. Image: Wikimedia Commons.*

## Margin and support vectors
- **Margin:** the minimum distance between the proposed boundary and the closest point(s) from each class.
- **Support vectors:** the samples close to the boundary (the class border points) that decide the margin.
- A single dataset may have **multiple possible boundaries**. The one with the **maximum margin** is most beneficial: because of the high margin, even if new data varies a little from the training data, the error stays low. (The line with the minimum loss alone has a small margin.)

## Predicting
- **Binary classification:** points on either side of the boundary go to the respective class. A new point's class depends on which side it lies.
- **Regression:** a linear equation is formed from the decision boundary, transformed into a probability with the logistic function, and that output is used for regression.

## Non-linear data
The **kernel trick** transforms the data by adding non-linear features (x², cos(x), x⁵, polar coordinates …) so that a **linear boundary** becomes possible. The kernel does this efficiently **only once, not in every iteration.** See [[kernel-trick]], [[kernel-functions]] and [[svm-kernel-example]].

Settings: [[svm-parameters]]. Compare [[logistic-regression]] (linear only).
