---
id: probability-basics
title: "Probability Basics: Joint, Marginal, Conditional, Bayes Rule"
type: concept
prerequisites: []
related: ["naive-bayes", "naive-bayes-example"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

- **Joint probability:** the probability of two events occurring simultaneously.
- **Marginal probability:** the probability of an event irrespective of the outcome of another variable.
- **Conditional probability:** the probability of one event occurring in the presence of a second event.

## From joint probability to the Bayes rule
- **A and B independent:** P(AB) = P(A) · P(B)
- **A and B dependent:** P(AB) = P(A) · P(B | A) = P(B) · P(A | B)

## Bayesian model
$$P(C \mid x) = \frac{P(C)\,P(x \mid C)}{P(x)}$$
- **LHS → prediction, RHS → training.**
- P(C | x): probability of the class given x (for example, x is an input and the class is cat or dog).
- P(C): probability of the class in the training data.
- P(x | C): probability of x when C is given, in the training data.
- P(x): probability of x in the complete sample space / training data.

Used by [[naive-bayes]].
