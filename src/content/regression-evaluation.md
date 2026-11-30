---
id: regression-evaluation
title: "Regression Evaluation"
type: concept
prerequisites: []
related: ["model-evaluation", "cart-regression"]
alsoRelevantTo: []
source: Day 5 slides
---

A regressor gives a **numeric value**; the outputs need to be evaluated to improve its performance. Your slide lists:
- **Mean Absolute Error (MAE)**
- **Root Mean Squared Error (RMSE)**
- **Coefficient of Determination / R-squared (R²)**, **not for time series**

> ✦ Added by AI (formulas; your slide names only the metrics)
$$MAE = \frac{1}{n}\sum \lvert y - \hat{y} \rvert \qquad RMSE = \sqrt{\frac{1}{n}\sum (y - \hat{y})^2} \qquad R^2 = 1 - \frac{\sum (y-\hat{y})^2}{\sum (y-\bar{y})^2}$$

The same MSE / MAE are the split criteria of [[cart-regression]]. Part of [[model-evaluation]].
