---
id: naive-bayes
title: "Naive Bayes"
type: algorithm
prerequisites: []
related: ["probability-basics", "naive-bayes-example", "naive-bayes-types"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

## Definition (from your notes)
- **Used for binary classification only.** Input features x1, x2, x3 go in; a **yes / no** (binary) output comes out.
- **Assumption:** the input consists of a set of **independent features / columns.**
- A **Bayesian probabilistic model** is used.
- **Simple yet effective** and **highly scalable.** The performance is not that good, though.
- **Application:** automatic medical case classification / diagnosis.

> ✦ Added by AI: scikit-learn's Naive Bayes classes also accept more than two classes.
> **When does Naive Bayes fail?** Mainly when the features are strongly **dependent** (the independence assumption is broken), and when a value never appeared with a class in the training data (a probability of 0 wipes out the whole product, as with P(night | Accident = No) = 0 in your example).

## Bayesian model
P(C | x) = P(C) · P(x | C) / P(x). See [[probability-basics]].

## Learn more
- A full worked example: [[naive-bayes-example]]
- Which Naive Bayes to use: [[naive-bayes-types]]
