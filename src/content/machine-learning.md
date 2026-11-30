---
id: machine-learning
title: "Machine Learning"
type: category
prerequisites: []
related: ["ai-vs-ml-vs-dl", "supervised-learning", "unsupervised-learning", "reinforcement-learning", "data-preprocessing", "eda", "case-studies"]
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

## Explore from here
- [[ai-vs-ml-vs-dl]]
- Types of learning: [[supervised-learning]], [[unsupervised-learning]], [[reinforcement-learning]]
- How a model is built: [[ml-model-building-flow]]
- Preparing data: [[data-preprocessing]]
- Understanding data first: [[eda]]
- Worked examples: [[case-studies]]
- Planning a project: [[how-to-approach-an-ml-project]]
- Reality check: [[limits-of-ai]]
- Tooling: [[pandas-basics]]

- Tree-based model: [[decision-tree]] (under [[classification]])

- Judging models: [[model-evaluation]]
- Combining models: [[ensemble-learning]]
