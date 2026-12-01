---
id: bias-and-variance
title: Bias and Variance
type: concept
prerequisites: []
related:
- bagging
- boosting
- overfitting
alsoRelevantTo: []
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Bias describes systematic error caused by model assumptions; variance describes sensitivity to changes in the training sample. High bias often corresponds to underfitting and high variance often corresponds to overfitting. Neither is directly identical to a single training error.

## Intuition
Suppose the true value is 100. Models trained on different samples predict 70,71,69: stable but systematically low (high bias, low variance). Predictions 70,100,130 average to 100 but vary widely (low bias, high variance). A useful model aims to be both accurate and stable.

> ✦ Added by AI — decomposition, numerical example and diagnostics.

## Mathematical decomposition
For squared error at a fixed input, with independent zero-mean observation noise of variance $\sigma^2$:
$$\mathbb E[(Y-\hat f(x))^2]=\operatorname{Bias}[\hat f(x)]^2+\operatorname{Var}[\hat f(x)]+\sigma^2.$$
Bias is $\mathbb E[\hat f(x)]-f(x)$. Variance measures the dispersion of predictions over different training sets. Irreducible noise cannot be removed by the model.

For 70,71,69 the mean is 70, squared bias=900 and population variance=2/3. For 70,100,130 the mean is 100, squared bias=0 and variance=600. The decomposition helps explain why accuracy depends on both terms.

## Diagnostics and solutions
| Pattern | Likely issue | Possible action |
|---|---|---|
| Training and validation errors high | Underfitting | More informative features or capacity |
| Training error low, validation error high | Overfitting | Regularization, more data, simpler model |
| Both errors low | Good fit | Confirm with independent test |

[[bagging]] often reduces variance; [[boosting]] often reduces bias by adding corrections but can overfit. [[random-forest]] reduces correlation through randomization. See [[overfitting]].

## Python demonstration

```python
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
X, y = load_diabetes(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42)
from sklearn.tree import DecisionTreeRegressor
from sklearn.model_selection import cross_val_score
for depth in [1,3,8,None]:
    model = DecisionTreeRegressor(max_depth=depth,random_state=42)
    model.fit(X_train,y_train)
    cv = -cross_val_score(model,X_train,y_train,cv=5,
                           scoring='neg_mean_absolute_error').mean()
    print(depth, mean_absolute_error(y_train,model.predict(X_train)), cv)
```

## Interview questions
**Can a model have both high bias and variance?** Yes. **Does bagging guarantee low variance?** No; correlation matters. **Is test error a direct measurement of bias?** No; it combines several effects.

## References
- Day 6 slide 15 and handwritten boosting notes.
