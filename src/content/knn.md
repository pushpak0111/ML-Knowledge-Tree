---
id: knn
title: "K Nearest Neighbors (KNN)"
type: algorithm
prerequisites: []
related: ["k-means", "classification-threshold"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

## Definition
- **K = the number of nearest neighbours**, given by the user. (Don't mix it up with k-means, where k is the number of clusters: [[k-means]].)
- Used for **classification (binary and multi-class) as well as regression.** Can also be used in unsupervised learning, to understand the distribution of data and the distance between neighbours.
- **Training:** it just arranges the training data by **creating a KD tree.** The tree gives the closest points / neighbours.

![KNN classification](https://commons.wikimedia.org/wiki/Special:FilePath/KnnClassification.svg)
*The new point (green) is classified by its K nearest neighbours. Image: Wikimedia Commons.*

## Prediction
- Example K = 3: the input is immediately arranged with its **3 neighbours.**
- **Classification:** the class with the **maximum neighbours (majority)** is the output class.
- **Regression:** the **mean of the K neighbours** is taken.
- For the classification task the default threshold is **0.5** (like the sigmoid): see [[classification-threshold]].
