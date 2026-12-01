---
id: learning-rate
title: Learning Rate
type: concept
prerequisites: []
related:
- gradient-descent
- gradient-boosting
- boosting
alsoRelevantTo: []
source: Day 6 lecture slides + handwritten notes
---

## Definition
More learning rate means more changes are made in each iteration. Lecture recommends tuning learning rate and number of estimators together.

## Worked example
> ✦ Added by AI

With a gradient of 4 and old weight 10, $w_{new}=10-0.1(4)=9.6$. With learning rate 0.5 the new weight is 8. A larger learning rate makes a larger step, but is not automatically better.

For gradient boosting, shrinkage scales each new learner's contribution: $F_m(x)=F_{m-1}(x)+\eta h_m(x)$ (simplified). A smaller rate often needs more estimators. Use validation to choose both.
