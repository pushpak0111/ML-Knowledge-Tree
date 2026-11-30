---
id: classification
title: "Classification"
type: category
prerequisites: []
related: ["regression", "classification-algorithms", "classification-evaluation", "decision-tree"]
alsoRelevantTo: []
source: Day 1 notes
---

## The path of a classification project
**Data** ([[eda]]) → **Preprocess** ([[data-preprocessing]]) → **Pick an algorithm** ([[classification-algorithms]]) → **Evaluate** ([[classification-evaluation]])

## Definition
Classification predicts **a label / class**.

## Examples
- Predict a bank loan customer's class: **defaulter** or **regular**.
- Employee attrition (Yes/No) from `Employee_attrition.csv`.
- Diabetic / non-diabetic from patient data (see [[machine-learning]]).

## Methods mentioned in your slides
Naive Bayes, SVM, Decision Tree and many other methods.

> Algorithm pages will be added when you upload those notes.

## Related
[[regression]] predicts a number instead.

## Algorithms
- [[decision-tree]] (Day 4)

## From your Day 5 slides and notes
**Classification task:** predict a class / label using features / columns.
- **Binary classification:** only two classes in the output. **Positive class (1)** when test results are positive (diabetes detected), **negative class (0)** otherwise. Example: in an image, "dog present" is the positive class and "dog absent" the negative class.
- **Multi-class classification:** more than two classes in the output. Example: predict a breathing problem from an X-ray: Normal, Asthma or Covid-19.

**Basic models:** [[logistic-regression]], [[naive-bayes]], [[svm]], [[knn]], [[decision-tree]], Linear Discriminant Analysis (LDA).
**Ensemble models:** [[ensemble-learning]].

How to judge a classifier: [[classification-evaluation]]. A practice run: [[heart-disease-classification-practice]].
