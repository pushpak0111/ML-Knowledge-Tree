---
id: python-basics-practice
title: "Simple Python Practice"
type: tool
prerequisites: []
related: ["label-encoding"]
alsoRelevantTo: []
source: Day 2 notes
---

## Your tasks
1. Write a function. Given a list of strings, find the unique values and return them.
2. Write a function. Given a list of strings, convert every string to a number based on its alphabetical order in the given list. Example: `l = ['A','B','A','D']` → `[0, 1, 0, 2]` (A=0, B=1, D=2).
3. Write a function. Given a list of numbers, find mean, median and mode **without using any library**.

> ✦ Added by AI: possible solutions (yours were not in the files).

```python
def unique_values(items):
    result = []
    for x in items:
        if x not in result:
            result.append(x)
    return result

def encode(items):
    uniq = sorted(unique_values(items))
    mapping = {s: i for i, s in enumerate(uniq)}
    return [mapping[s] for s in items]
# encode(['A','B','A','D'])  ->  [0, 1, 0, 2]

def mean_median_mode(nums):
    n = len(nums)
    mean = sum(nums) / n
    s = sorted(nums)
    median = s[n // 2] if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    best = max(counts.values())
    mode = [k for k, v in counts.items() if v == best]
    return mean, median, mode
```

Task 2 is the same idea as [[label-encoding]]. Back to [[pandas-basics]].
