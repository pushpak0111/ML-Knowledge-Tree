---
id: reinforcement-learning
title: "Reinforcement Learning"
type: category
prerequisites: []
related: ["rl-agent", "rl-environment", "rl-state", "rl-reward", "exploration-vs-exploitation"]
alsoRelevantTo: []
source: Day 1 + Day 2 handwritten notes
---

## Definition
An **intelligent agent** in an **environment** takes decisions and learns from them based on **feedback**.

- It is a **continuous learning** process (continuous training with user feedback).

## The parts (from your handwritten notes)
```mermaid
flowchart LR
  A["Agent"] -- "action" --> E["Environment"]
  E -- "state" --> A
  E -- "reward" --> A
```
> ✦ Added by AI (redrawn from your diagram)

- [[rl-agent]]: the decision maker or learner
- [[rl-environment]]: the world or system the agent operates in
- [[rl-state]]: the agent's current situation or position in the environment
- [[rl-reward]]: feedback from the environment

## Two ways the agent takes an action
1. **Exploration:** trying out something new
2. **Exploiting:** trying the best known action to maximize rewards

See [[exploration-vs-exploitation]].
