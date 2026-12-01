---
id: boosting
title: Boosting
type: category
prerequisites:
- ensemble-learning
related:
- adaboost
- gradient-boosting
- xgboost
- catboost
- lightgbm
- learning-rate
alsoRelevantTo:
- classification
- regression
source: Day 6 lecture and handwritten notes; expanded study explanations
---

## Definition
Boosting combines weak learners built iteratively. Each new learner tries to improve the current ensemble, and the final prediction combines contributions across rounds. It can address binary classification, multiclass classification and regression.

## Intuition
The handwritten boundary sketch shows several simple models: M1 misses some black and blue points, M2 corrects a different region, and M3 contributes another boundary. Combining the learners can form a more useful decision boundary than an individual weak learner.

```mermaid
flowchart LR
 D[Training data] --> M1[Weak learner 1]
 M1 --> E1[Errors or gradients]
 E1 --> M2[Weak learner 2]
 M2 --> E2[Updated errors]
 E2 --> M3[Weak learner 3]
 M1 --> A[Combined prediction]
 M2 --> A
 M3 --> A
```

> ✦ Added by AI — technical distinctions, mathematical example and code. The classroom diagram is represented by the flowchart above.

## Two important variants
- [[adaboost]] changes the importance of misclassified samples in successive rounds.
- [[gradient-boosting]] fits new learners to directions that reduce the current loss. For squared error these directions are residuals.

The handwritten equation $w_{new}=w_{old}-\alpha\,\partial L/\partial w$ is the general [[gradient-descent]] update, not a universal boosting sample-weight formula. In gradient boosting the analogous update is on the prediction function.

## Additive model
$$F_m(x)=F_{m-1}(x)+\eta h_m(x)$$
where h is a fitted correction and eta is the [[learning-rate]]. For a target 10, starting prediction 6, and a learner predicting correction 4, eta=0.5 gives 8; the next residual is 2. If the next correction is 2, the prediction becomes 9. Actual tree corrections depend on multiple training rows and the loss.

## Main algorithms
| Algorithm | Distinctive idea |
|---|---|
| [[adaboost]] | Reweight observations |
| [[gradient-boosting]] | Fit negative loss gradients |
| [[xgboost]] | Regularized boosted trees and optimized split computation |
| [[catboost]] | Categorical handling and ordered methods |
| [[lightgbm]] | Histogram-based leaf-wise growth |

## Training trade-offs
Boosting often reduces bias by progressively improving a weak model. Variance may rise if complexity becomes excessive; see [[bias-and-variance]]. Larger learning rates do not guarantee better performance. Sequential rounds depend on previous predictions, even when split computation is parallelized. Tune number of learners and learning rate together using validation.

## Python example

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42)
from sklearn.ensemble import GradientBoostingClassifier
model = GradientBoostingClassifier(n_estimators=100, learning_rate=0.05, max_depth=2, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
print(classification_report(y_test, y_pred))
```

## Interview questions
**Why sequential?** Each round depends on current ensemble errors. **Are trees mandatory?** No, although trees are common. **Does boosting always beat bagging?** No; noisy labels and poor tuning can hurt performance.

## References
- Day 6 slides 15–16 and Boosting.png / handwritten boundary sketch.
- [GradientBoostingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingClassifier.html)
