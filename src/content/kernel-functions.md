---
id: kernel-functions
title: "Kernel Functions"
type: technique
prerequisites: []
related: ["kernel-pca", "kernel-trick"]
alsoRelevantTo: []
source: Day 2 notes
---

| Kernel | Formula | Notes |
|---|---|---|
| **Linear** | $K(x_1,x_2)=x_1\cdot x_2$ | Simple dot product. Equivalent to standard PCA. |
| **Polynomial** | $K(x_1,x_2)=(\gamma\,x_1\cdot x_2+c_0)^{d}$ | Captures feature interactions and curved boundaries. |
| **RBF (Gaussian)** | $K(x_1,x_2)=e^{-\gamma\lVert x_1-x_2\rVert^2}$ | Measures local similarity; nearby points become highly similar. **Most used kernel.** |
| **Sigmoid** | $K(x_1,x_2)=\tanh(\gamma\,x_1\cdot x_2+c_0)$ | Similar to a neural network activation. Rarely used. |
| **Cosine** | $K(x,y)=\dfrac{x\cdot y}{\lVert x\rVert\,\lVert y\rVert}$ | Cosine of the angle between two vectors; x·y is the dot product and ‖x‖, ‖y‖ are Euclidean norms. |

## Which kernel for which situation
| Situation | Best kernel |
|---|---|
| Linear data | Linear |
| Moderate non-linear data | Polynomial |
| Complex data | RBF (Gaussian) |
| Sparse / text data | Cosine |
| Image data | RBF (Gaussian) |

Used in [[kernel-pca]] through the [[kernel-trick]].

## From your handwritten notes
- **RBF:** gamma gives the **radius of impact**. The norm in the formula is the 2nd norm.
- **Cosine:** used to find **cosine similarity between text data**.
- **Polynomial:** (gamma · x1·x2 + coef0)^degree.
