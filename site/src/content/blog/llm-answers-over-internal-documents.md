---
title: Putting an LLM answer engine into production
description: Notes from building question answering over a large set of internal documents for Client A.
date: 2026-10-08
placeholder: true
project:
    client: Client A
    stack: [Python, Postgres, pgvector, LLM]
---

_Sample post for refining the design. Replace or delete before launch._

Client A wanted people to ask questions of a large set of internal documents and get answers they could trust.

## How it works

Semantic search pulls the passages most related to the question. An LLM writes the answer from those passages, and the answer cites each one it used.

<figure>
  <img src="/blog/sample-redacted.svg" alt="The answer screen, with the client's navigation and data redacted" width="1200" height="675" />
  <figcaption>The answer screen. Navigation, names, and data are redacted.</figcaption>
</figure>

## The hard parts

Getting an answer was easy. The work was in three places:

- **Tone.** Answers had to sound like the client, not like a chatbot.
- **Staying on the sources.** An answer that the passages don't support is worse than no answer.
- **Measuring quality.** Without a fixed test, every prompt change was a guess.

I built a small evaluation set from real questions and ran it on every prompt change:

```python
def run_eval(cases, answer):
    results = []
    for case in cases:
        reply = answer(case.question)
        results.append({
            "id": case.id,
            "cited": set(reply.citations) >= case.required_sources,
            "grounded": reply.grounded,
        })
    return results
```
