---
id: naive-bayes-example
title: "Naive Bayes: Worked Example (Accident Data)"
type: technique
prerequisites: []
related: ["naive-bayes", "probability-basics"]
alsoRelevantTo: []
source: Day 5 slides + handwritten notes
---

## Data
| Sr | Time (X1) | Vehicle (X2) | Accident (Y) |
|---|---|---|---|
| 1 | Early Morning | Heavy | Yes |
| 2 | Early Morning | Light | No |
| 3 | Early Morning | Light | Yes |
| 4 | Early Morning | Heavy | No |
| 5 | Early Morning | Heavy | Yes |
| 6 | Early Morning | Heavy | No |
| 7 | Evening | Light | Yes |
| 8 | Evening | Light | No |
| 9 | Evening | Heavy | No |
| 10 | Evening | Heavy | Yes |
| 11 | Day Time | Heavy | No |
| 12 | Day Time | Heavy | Yes |
| 13 | Day Time | Light | No |
| 14 | Night | Light | Yes |

## Probabilities
- P(Accident) = 0.5, P(No Accident) = 0.5
- P(em) = 6/14, P(day time) = 3/14, P(ev) = 4/14, P(night) = 1/14
- P(light) = 6/14, P(heavy) = 8/14

| Given Accident = Yes | | Given Accident = No | |
|---|---|---|---|
| P(daytime \| Acc) | 1/7 | P(daytime \| No) | 2/7 |
| P(em \| Acc) | 3/7 | P(em \| No) | 3/7 |
| P(ev \| Acc) | 2/7 | P(ev \| No) | 2/7 |
| P(night \| Acc) | 1/7 | P(night \| No) | 0 |
| P(light \| Acc) | 3/7 | P(light \| No) | 3/7 |
| P(heavy \| Acc) | 4/7 | P(heavy \| No) | 4/7 |

## Predictions (from your slide)
- P(Accident | em) = P(em | Accident) · P(Accident) / P(em) = (3/7 · 7/14) / (6/14) = **3/6**
- P(Accident | DT) = (1/7 · 7/14) / (3/14) = **1/3**
- P(Accident | (em, light)) = P(Acc | em) · P(Acc | light) = 3/6 · 3/6 = **0.25**
- In general: P(C | (x1, x2, … xn)) = P(C|x1) · P(C|x2) · … · P(C|xn)

> ✦ Added by AI: the textbook Naive Bayes multiplies the class prior with each P(xi | C) and compares the products across classes: P(C) · ΠP(xi | C). Your slide uses the simplified product shown above.

See [[probability-basics]]. Part of [[naive-bayes]].
