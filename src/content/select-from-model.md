---
id: select-from-model
title: "Select From Model"
type: technique
prerequisites: []
related: ["rfe", "decision-tree"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

- **Train a supervised model and extract the feature importance.**
- **Select the top few features by threshold or by count.** Pass the `threshold` or `max_features` to select.
- **Compatible models (classification / regression):** Decision Tree, Random Forest, AdaBoost; Linear SVM; Logistic Regression (classifier only); LASSO, Ridge (regression only).

## Code from your notebook (Decision Tree on the bank churners data)
```python
from sklearn.tree import DecisionTreeClassifier
dt = DecisionTreeClassifier(random_state=7)
dt.fit(X_train, Y_train)

# importance of every feature
for imp, col in sorted(zip(dt.feature_importances_, X_train.columns)):
    print(col, imp)

# select by threshold
X_train.columns[dt.feature_importances_ > 0.02]

mean_imp = sum(dt.feature_importances_) / len(dt.feature_importances_)
X_train.columns[dt.feature_importances_ > mean_imp]        # mean importance as threshold

# select by count: top 5 / top 10
sorted(zip(dt.feature_importances_, X_train.columns), reverse=True)[:5]
sorted(zip(dt.feature_importances_, X_train.columns), reverse=True)[:10]
```
Importance comes from [[decision-tree]]. Compare [[rfe]]. Part of [[feature-selection]].
