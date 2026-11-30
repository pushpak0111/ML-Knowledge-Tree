---
id: cart-regression
title: "CART for Regression"
type: technique
prerequisites: []
related: ["cart", "dt-advantages-disadvantages"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

- **Leaf nodes have the mean of the target column** (the prediction value): the mean of the target of all rows present in the leaf node is taken as the prediction.
- **Data is split to reduce the variance (error) in the target variable.** The split which results in the minimum variance is selected. The working is similar to classification trees, only the criterion changes.
- **Cost function:** sum of squared error.

## Criteria for split (important, in your notes)
$$MSE = \frac{1}{n}\sum (y_{actual} - y_{predicted})^2 \qquad MAE = \frac{1}{n}\sum \lvert y_{actual} - y_{predicted} \rvert$$

## Limitation
A decision tree in regression **can never predict a value beyond the range** it was trained on, because the mean of a leaf lies only between that range. Your slides show a "CART regression failure case" as a picture.

Part of [[cart]] and [[decision-tree]]; compare [[regression]].
