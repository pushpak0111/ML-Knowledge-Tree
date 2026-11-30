---
id: kernel-trick
title: "Kernel Trick"
type: concept
prerequisites: []
related: ["kernel-pca", "kernel-functions"]
alsoRelevantTo: []
source: Day 2 notes
---

We **never calculate the actual data points in the higher dimensional space**. We only calculate the **similarity (dot product) between points**.

The similarity function is a kernel: see [[kernel-functions]]. Used by [[kernel-pca]].

[[svm]] uses the kernel trick to draw non-linear boundaries: see [[svm-kernel-example]].
