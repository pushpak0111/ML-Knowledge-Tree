---
id: regularization-feature-selection
title: "Regularization Based Feature Selection"
type: technique
prerequisites: []
related: ["select-from-model"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

**Classification models using L1 or L2**
- **Linear SVM** (L2 penalty)
- **Logistic Regression** (L1 or L2, either can be used)
- **SVM with a non-linear kernel:** the selected features cannot be interpreted by humans, because it maps the features to a completely new hyperspace.

**Regression models using L1 or L2**
- **LASSO:** L1 penalty
- **Ridge:** L2 penalty
- **ElasticNet:** L1 and L2 both

Part of [[feature-selection]]. Compare [[select-from-model]].
