---
id: cart-classification
title: "CART for Classification"
type: technique
prerequisites: []
related: ["gini-index", "entropy"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

- **Leaf nodes will have the predicted class.**
- Directly supports **binary** and **multi-class** classification, with **no extra calculation or processing** for multi-class.
- **Split cost function** (criterion for split; it measures how important each feature / column is):
  - [[gini-index]] (CART uses it by default)
  - [[entropy]] (Information Gain)

Part of [[cart]].
