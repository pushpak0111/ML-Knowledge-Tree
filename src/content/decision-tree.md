---
id: decision-tree
title: "Decision Tree"
type: algorithm
prerequisites: []
related: ["cart", "dt-terminology", "dt-parameters", "pruning", "dt-advantages-disadvantages", "overfitting", "feature-selection"]
alsoRelevantTo: []
source: Day 4 slides + handwritten notes
---

## Definition
- A **supervised learning** model (both X and Y are provided).
- Can be used for **classification** and **regression** ([[classification]], [[regression]]).
- **Binary and multi-class** problems are both supported.
- **Similar to human decision making.**
- A **weak algorithm**, easy to over-fit on training data ([[overfitting]]).

## Intuition: "Which mobile to purchase?"
How do you decide? What are the important parameters?
- Features to take decisions: **price, mileage, fuel type, cc, maintenance, brand, review, colour, type** (height was crossed out).
- **Most important:** price, review, mileage / brand.

## Example: "Which bike to purchase?"
Data: 100 different bike models. Goal: select a few models in which we would invest to buy.

```mermaid
flowchart TD
  A["price < 1L ?"] -- "yes (50)" --> B["review > 4 ?"]
  A -- "no (50)" --> C["brand == RE ?"]
  B -- "yes (10)" --> D["split further: 5 yes / 5 no"]
  B -- "no (40)" --> E["reject"]
  C -- "yes" --> F["..."]
  C -- "no" --> G["..."]
```
> ✦ Added by AI (redrawn from your sketch)

![Decision tree of Titanic survivors](https://commons.wikimedia.org/wiki/Special:FilePath/CART_tree_titanic_survivors.png)
*A real tree: survival of Titanic passengers (sibsp = number of spouses or siblings aboard). Image: Wikimedia Commons.*

## Popular algorithms
1. **CART**: [[cart]]
2. **ID3** (Iterative Dichotomiser 3)

## Applications
1. Classification problems
2. Regression problems
3. **Feature selection** ([[select-from-model]])

## Learn more
- Words used in trees: [[dt-terminology]]
- Settings: [[dt-parameters]]
- Controlling overfitting: [[pruning]], [[overfitting]]
- Good and bad points: [[dt-advantages-disadvantages]]

## Does a decision tree support non-linear boundaries? Why?
Yes. The same feature can repeat in different nodes, so the tree cuts the data into many small parts and the combined boundary becomes non-linear ([[cart]]). A single logistic regression line cannot do this ([[logistic-regression]]).
