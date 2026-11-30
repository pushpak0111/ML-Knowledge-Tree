---
id: dt-parameters
title: "Decision Tree Parameters (scikit-learn)"
type: category
prerequisites: []
related: ["dt-criterion", "dt-min-samples-leaf", "dt-max-features", "dt-splitter", "dt-max-depth", "dt-ccp-alpha", "dt-class-weight"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

```python
from sklearn.tree import DecisionTreeClassifier
dt = DecisionTreeClassifier(criterion="gini", min_samples_leaf=1, max_features=None,
                            splitter="best", max_depth=None, ccp_alpha=0.0,
                            class_weight=None, random_state=7)
```
> ✦ Added by AI (code; the values shown are scikit-learn's defaults)

1. [[dt-criterion]]: criteria for split (Gini or entropy)
2. [[dt-min-samples-leaf]]: controls overfitting
3. [[dt-max-features]]: features considered at a split
4. [[dt-splitter]]: best split or random split
5. [[dt-max-depth]]: controls overfitting
6. [[dt-ccp-alpha]]: cost complexity pruning
7. [[dt-class-weight]]: balance imbalanced data

Part of [[decision-tree]]. The best values must be found by fine tuning (see [[overfitting]]).
