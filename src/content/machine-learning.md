---
id: machine-learning
title: "Machine Learning"
type: category
prerequisites: []
related: ["ml-basics", "understand-data", "data-preprocessing", "supervised-learning", "unsupervised-learning", "reinforcement-learning", "improve-and-apply"]
alsoRelevantTo: []
source: Day 1 notes
---

## Definition
> "Field of study that gives computers the ability to learn without being explicitly programmed" — Prof. Arthur Samuel, 1959.

In simple words: **software learns the patterns in data.**

## Classical programming vs Machine Learning
| | Input | Output |
|---|---|---|
| Classical programming | Rules + sample data | Answers |
| Machine Learning | Huge data + answers | Patterns / rules |

```mermaid
flowchart LR
  subgraph Classical Programming
    A[Rules + Data] --> B[Program] --> C[Answers]
  end
  subgraph Machine Learning
    D[Data + Answers] --> E[Learning] --> F[Patterns / Rules]
  end
```
> ✦ Added by AI (diagram only; table is from your slides)

## Intuition
- Machines find the **pattern** in input data.
- This pattern is **mapped** to a certain output.
- Using the pattern and mapping, the machine can **predict the output for new inputs**.
- **This pattern and mapping is knowledge!**

## Examples
- **Dogs vs cats:** the machine finds patterns in images of dogs and cats, and maps those patterns to the output "dog" or "cat".
- **Diabetes:** from diabetic patient data, the machine finds patterns in age, BP and sugar level, then maps them to a class (diabetic / non-diabetic).

## Why Machine Learning?
- **Deterministic vs non-deterministic solutions.** Some problems cannot be solved with fixed rules (e.g. face detection, fingerprint scanner).
- Can we get 100% success every time? No, so we need **statistics**.

## Applications
Finger print scanner · Share market analysis · Iris scanner · Number plate detection · Diabetes detection · Recommendation system · IoT based predictive maintenance · IoT based monitoring of a manufacturing plant

## How an AI engineer thinks
```mermaid
flowchart LR
  D["1. Understand the data"] --> L["2. Choose the learning type"]
  L --> P["3. Preprocess the data"]
  P --> A["4. Apply an algorithm"]
  A --> E["5. Check the evaluation metrics"]
  E -. "improve" .-> A
```
> ✦ Added by AI (diagram; the order follows your teacher's way of thinking)

The tree below follows this order. Each learning type has its **own algorithms and its own evaluation metrics** inside it.

## Explore from here
1. [[ml-basics]]: AI vs ML vs DL, limits of AI, project steps, the model building flow
2. [[understand-data]]: [[pandas-basics]] and [[eda]]
3. [[data-preprocessing]]: cleaning, encoding, scaling, [[feature-selection]]
4. **Choose the learning type:**
   - [[supervised-learning]] → [[classification]] ([[classification-algorithms]], [[classification-evaluation]]) and [[regression]] ([[regression-algorithms]], [[regression-evaluation]])
   - [[unsupervised-learning]] → [[clustering]] ([[clustering-algorithms]], [[clustering-evaluation]]), [[dimensionality-reduction]], [[outlier-detection]]
   - [[reinforcement-learning]]
5. [[improve-and-apply]]: [[improving-model-performance]] and [[case-studies]]
