---
title: On AI code quality
description: What 1k+ PRs merged with 24/7 AI agents taught me, and how you can improve your work using AI
date: 2026-12-20
draft: true
---

Building software has never been easier, but there’s a huge difference between AI slop projects and real production systems.

Whether you’re a solo dev or large organization, I think it’s important to take a step back and examine your systems, harnesses, practices, and code regularly to make sure what you’re building remains sustainable. AI, used effectively with the right guardrails, can improve and maintain your code in ways that enable rapid development at levels not previously believed to be achievable.

First off, coding agents and how you work with them have evolved massively and will continue to evolve into the future. I’ve been using AI assistants to code as far back as 2021, when the [GitHub Copilot Technical Preview](https://blog.github.com/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/) was first announced. Back then, it was just tab-autocomplete. You still had to know how to code without it to do anything useful. I remember searching on YouTube and reading books, articles, and really any resource I could get my hands on to learn as much as possible about crafting the *perfect* code and codebase design. It was (and still is to a certain extent) *very* easy to get lost in optimizations. It took a lot of raw experience – including trying different patterns and systems – to get the shape of your code and codebase right. GitHub Copilot was great for single or multi-line completions, but it couldn’t build a full app and couldn’t be used with a feedback mechanism. This meant building software involved many different areas:

1. Architecting and designing your codebase to build in a scalable and maintainable way
2. Understanding every line of code and how it integrates with other code and systems
3. Maintaining a mental model of how the code fit together (not just the systems)
4. Writing effective tests (this step often skipped)
… and so on.

The thing is, these skills are still necessary in a large capacity today. At least, for software that solves real problems and/or operates as critical systems and infrastructure. What has changed is how fast software evolves through agentic coding with AI tools like Claude Code, Codex, Grok Build, and the hundreds of other options for pointing an LLM at a codebase.

One of the first critiques I had with agentic coding in its early days even up until late last year (2025) was just how difficult it was to get a decent output. Earlier models tended to write code in one file or had terribly designed code which required complete rewrites. I remember saving prompt snippets (this was prior to [Skills](https://agentskills.io/home)) to try and influence how the model wrote functions or organized my codebase. There was an entire craft around *how* to ask Claude or ChatGPT (Codex) the *right way*; it became a skill itself for a short period. I remember talking with colleagues and explaining that asking *“this way”* just *“worked”* (which usually was met with looks of confusion and sometimes awe). The code may have worked and passed tests, but it was borderline unreadable at the time. As the models have advanced, the fixes to these little annoyances have been trained into them and the tools and techniques have become a lot more widespread, tested, and easier to use. I remember when Claude finally started doing more [Test Driven Development (TDD)](https://en.wikipedia.org/wiki/Test-driven_development) on its own without asking (it was such a breath of fresh air at the time).

Since frontier models are now capable of undertaking previously highly impractical tasks at incredibly high velocity, such as [recreating my wedding venue in Unreal Engine in three days](https://jacklabbe.com/resume#venue-builder) or taking a greenfield project from 0 and having a working prototype in hours, I think it’s important to continuously evolve the way software is built to optimize not only the creation (generation) of code, but **also** the review and verification that the code functions as intended and meets a minimum quality bar before it’s considered “production”. Building a product or system that functions well requires working directly with AI agents or teams of agents to orchestrate. There’s a balance of creative freedom and guardrails that's needed to produce good outputs.

## What is a "good output"?

It depends. This is where having a blend of taste and direction is incredibly important. Direction must be mostly *self-guided* in this era (i.e. you must be fully in charge of the outcome to make any meaningful progress). To build effectively with AI agents, the most important part is something that doesn’t even touch the models at all: **your why**.

What do I mean by this? In traditional software engineering, your *“why”* may have been resolving Jira tickets, fixing a bug, or implementing a feature. In the AI era of engineering, having visibility from start to finish can enable quick problem solving and high code velocity, ultimately aimed at achieving a project milestone faster and with higher quality. Owning entire systems is becoming more common, and even necessary, to effectively solve problems. If you’re solving a problem because "My manager or AI told me to do it”, you don’t have a deep enough understanding. **First principles problem solving is what drives great solutions**, and the only way to do that is by understanding a problem at its core.

My experience working for clients over the last 5+ years has taught me this. Much like in medicine, people oftentimes only report the symptoms of a deeper problem. As a fresh set of eyes joining a team for the first time, bringing my own methods without the cognitive debt of existing processes, I have often been in the best position to diagnose it. **The most important part is asking effective questions to gain a clear picture when doing a root cause analysis**, with the goal of uncovering what is actually causing the symptoms.

In many cases, there’s a delicate balance between first-principles thinking and staying grounded in actually solving the problem. AI is most useful in the hands of:
1. Someone who is experienced in their domain.
2. Someone who is willing to take it slow, learn a domain or task, and come to the table with a generalized set of problem solving skills to compress the time from problem to solution specific to the task or domain.

Direction tells you what problem is worth solving, how to solve it, and if you fully understand the constraints you’re operating under. The other half of defining *"good output”* is something less tangible and more human: taste.

Taste tells you whether the solution is actually any good.

If you’ve been around the AI side of X or the internet, you may have stumbled upon the idea of taste. I won’t go into the specifics, as I think [Brianna May (@Designer_Bri) captured the essence of it](https://www.human-md.ai/), but if I had to sum it up in one sentence, I’d say it means to refine what you’re building to get closer to the outcome you're imagining. *"Good"* varies from person to person and project to project; there is no source of truth for it. My own definition of *"good"* is from years of using both great and terrible software, and it is constantly evolving. Taste isn’t necessarily only a design indicator, but rather it’s the signal of an invisible "quality bar” which you strive to meet. This means "taste” is applicable to everything from low-level design patterns to actual visual design in GUI applications.

In practice, chasing that mental clarity rarely happens in a straight line. It often leads to discovery and new requirements that reshape what you're building to better solve problems. On my clients' projects, this has manifested as hundreds of internal prototypes and Figma designs, which are versioned and only the best iterations end up being used in meetings to gather feedback, collaboratively evaluate, and ultimately get closer to an intuitive, simple rendition of whatever outcome I’m striving to achieve. That back-and-forth is what discovers new features and use cases, which end up pushing me to improve how I think about building. Sometimes I frame it as *"I’m trying to connect the dots between problem and solution with checkpoints (deployments) along the way”*. With AI being able to rapidly prototype too, often I spin up many different versions based on my ideas, mixing and matching, combining and shaping the final vision.

## Connecting the dots

__Agents thrive on deterministic feedback.__ It's what allows an agent to run wild and still find the path to a *“good output.”* But before you can build deterministic checks that actually reflect your direction and taste, you have to clearly document and articulate your approach. In much of my recent work, this deterministic feedback has been everything from whiteboard sketches for visual design, codebase architecture, and system design to long voice dictation sessions with subagents or intermediary threads explaining and refining the description of my ideas (there’s a great concept I saw echoed across X which, among many things, has been helpful – ask your agent to repeat back to you in its own words what your original intention was). [Lauren Tan (@poteto) put this best.](https://x.com/poteto/status/2128224903812006072)

In the absence of feedback and automated checkpoints, LLMs and AI Agents will invent code, architecture and other assets out of their training data using the most likely next outcome. If you’re building a To Do app that looks like every other To Do app then this may be desirable. But if you’re solving a novel problem for a niche client in a niche industry, you cannot simply rely on the model’s training alone. You need a deterministic feedback loop of some kind. I think there are several layers to this:

![Layer 1: The Fast Lane](https://data.jacklabbe.com/blog/on-ai-code-quality/layer-1.png)

### Layer 1: The Fast Lane

This is the most familiar to engineers and developers, and is the easiest and cheapest layer to provide feedback in. This is your compiler, linter, and type checker. Most models and harnesses are now built around this, but that does not mean you can ignore it. In fact, this layer has a unique ability of highlighting syntax errors and simple bugs. Consider this layer like a first line of defense. Practically, setting up this layer is something you probably (and should) be doing in every project, whether using AI assistants or not.

Layer 1 is all about tight, fast iteration. Strict typing and linters enable code quality rules to be established; linting rules can even enforce architectural boundaries, like module import restrictions. When engineers worked without AI agents, strict linters and type systems often went unenforced as it created awkward ergonomics for people to get work done (we all had the repo with code-coverage requirements set by someone with a performance metric to hit). Agents on the other hand don't get annoyed when there’s friction, in fact it has the opposite effect – agents treat friction as feedback to improve their approach. Finding the right configuration can place helpful guardrails in your CI check pipelines and local test suites, allowing for more iteration in an agent’s own branch before a PR is made.

[TDD](https://en.wikipedia.org/wiki/Test-driven_development) shines in this layer too. It’s very easy for agents to write tests that *“pass”* but are entirely meaningless (sometimes referred to as rubber-stamping). Flipping the order of operations and writing tests to define what working behavior looks like first, and then implementing the actual feature second helps agents, who understand code and logic natively, understand your *__intent__* better. Instead of guessing what you meant, agents have a goal to optimize towards. Modern coding models are _heavily_ trained via reinforcement learning against verifiable pass/fail signals, so lean into this and take advantage of it.

**This layer comes before any prompting, AGENTS.md, or Skills.** This is super important. Models no longer need to have the greatest essay and logical prompt sent to them; they just need the right rules set up around them. Your goal should be to have the most vanilla Claude Code or Codex configuration possible.

![Layer 2: Testing your Tests](https://data.jacklabbe.com/blog/on-ai-code-quality/layer-2.png)

### Layer 2: Testing your Tests

In Layer 1, we focused on creating deterministic tests to provide a feedback layer to agents. There is a small problem with taking advantage of the verification pathways in a model’s “brain”: the model may find, exploit, and abuse a shortcut. Agents are really good at gaming metrics, even if it’s unintentional. The age-old saying of “once something becomes a metric, it is instantly unreliable” remains true, even with AI.

The most precise tool for catching poorly written agent tests is called [**Mutation Testing**](https://www.geeksforgeeks.org/software-engineering/software-testing-mutation-testing/). Essentially the goal of Mutation Testing is to evaluate the quality and effectiveness of test cases by introducing small mutations into the source code and checking whether the existing tests catch the bugs. For example:

Our intent is to give a user a discount if their age is 65 **OR** greater (including age 65).
```py
def is_eligible_for_discount(age: int) -> bool:
    return age >= 65
```

The original test may be:
```py
def test_discount():
    assert is_eligible_for_discount(70) is True  # Passes
    assert is_eligible_for_discount(30) is False # Passes
```
If you run a coverage test, this hits 100% line coverage.

A mutation test would then modify the original source by:
```py
def is_eligible_for_discount(age: int) -> bool:
    return age > 65
```
*Note the condition change from "greater than or equal to", to only "greater than"*

When we run our test suite to test for code coverage, all tests will pass:
```
assert is_eligible_for_discount(70) is True  # Passes
assert is_eligible_for_discount(30) is False # Passes
```

Since all test suites pass, we know the tests are **not** accurately testing the boundary condition and intent. This means the relevant tests should undergo a revision to ensure they are correctly testing the code. This can be tricky to get right, and can add a lot of extra overhead. That’s why most work I do skips this layer and goes straight to Layer 3, although it is useful in certain circumstances.


![Layer 3](https://data.jacklabbe.com/blog/on-ai-code-quality/layer-3.png)


### Layer 3: Formal Verification (of Core and High-Stakes Logic)

We’ve spent a lot of time examining lower-level, isolated functions of how the system actually behaves. Unit tests and linters prove software works when tested in isolation. This is a bit like checking the wheel on a car is round before driving. We are sure the wheel spins, but we have no idea if the wheel will fit within the wheel well, the brakes are strong enough to stop the car, the tire can withstand the weight of the vehicle, etc..

In order to determine if the system as a whole functions as intended, we need a way to systematically and deterministically define what our intent is. In the past engineers focused on performing Integration and End-to-End (E2E) Verification. This is still incredibly important, as it’s what allows us to test components together, a bit like taking our wheel from earlier and installing it onto an axel in a workshop to test a wheel hub and other components. Cars, comparatively, are quite simple. Wheels only have a few states (spinning, not spinning, installed or removed) but production systems may have hundreds or thousands of states, all of which interact with each other to produce some kind of value for the end user. Figuring out a way to model all the states and their transitions together helps catch unintended behavior, such as what happens when a user logs out while a form submission is in flight.

Tools like [TLA+](https://lamport.azurewebsites.net/tla/tla.html) and [TLC](https://github.com/tlaplus/tlaplus), were traditionally reserved for large distributed systems teams because writing specifications modeled as code was a slow process. LLMs can draft and iterate on formal specifications much faster than before, and a model checker like TLC can explore thousands of state combinations to prove designs are robust enough to hold up in a production environment. Think of this as simulating every state your application goes through, verifying the design and your intent, before any application code is written.

For example, let’s say an agent writes a worker function for a data ingestion pipeline. To prevent duplicate data processing, it should check whether a job is already marked processed before running it:
```
if not db.is_processed(job_id):
    run_ingestion(job_id)
    db.mark_processed(job_id)
```
If you write a unit test where one user, Alice, runs the job and then another user, Bob, tries to run the same job, Bob sees `processed = True` and skips it. Your unit tests pass with 100% coverage.

Now we model two concurrent workers (Alice and Bob) executing those exact two steps (check and run), and we define one rule (called an invariant): the job must execute at most once (executions <= 1).

```
---- MODULE Idempotency ----
EXTENDS Naturals

VARIABLES processed, executions, pc

Workers == {"Alice", "Bob"}

Init ==
    /\ processed = FALSE
    /\ executions = 0
    /\ pc = [w \in Workers |-> "check"]

Check(w) ==
    /\ pc[w] = "check"
    /\ IF processed = FALSE
       THEN pc' = [pc EXCEPT ![w] = "run"]
       ELSE pc' = [pc EXCEPT ![w] = "done"]
    /\ UNCHANGED <<processed, executions>>

Run(w) ==
    /\ pc[w] = "run"
    /\ executions' = executions + 1
    /\ processed' = TRUE
    /\ pc' = [pc EXCEPT ![w] = "done"]

Next == \E w \in Workers : Check(w) \/ Run(w)

AtMostOnce == executions <= 1
====
```

When you run TLC on this spec it exhaustively explores every possible interleaving of Alice and Bob.

![TLC Paths](https://data.jacklabbe.com/blog/on-ai-code-quality/tlc-paths.png)

In under a second, it spits out the exact counterexample trace that breaks at most once.

```tla
Error: Invariant AtMostOnce is violated.

State 1 (Initial):
  processed = FALSE, executions = 0
  pc = [Alice |-> "check", Bob |-> "check"]

State 2 (Alice checks):
  processed = FALSE, executions = 0
  pc = [Alice |-> "run", Bob |-> "check"]

...

State 5 (Bob runs):
  processed = TRUE, executions = 2   <-- Invariant violated!
  pc = [Alice |-> "done", Bob |-> "done"]
```

#### Why This Works So Well With Coding Agents

We never had to guess the race condition or write an edge case test with multithreading to try and reproduce it. TLA+ modeled our system, and TLC ran a deterministic step-by-step proof of the design, finding in this case a race condition. From there, agents can fix the spec with you and re-run TLC in this iterative loop until it passes. As long as your intent is accurately mapped in TLA+, then you can test each edge case for missed states, and catch bugs early. Once the model passes and all rules reflect your intended logic, you can then write the real application code.


#### Limitations

Tools like TLA+ and TLC are for state machines, not a simple CRUD boilerplate. For example, my personal website does not use formal verification (it’s just a static site). I have several applications built for clients whose backend logic is incredibly complex, mapping unknown inputs and known outputs together, and transitioning state along multiple stages of data ingestion processes, and so on. Those applications and their rules are modeled in TLA+ and verified using TLC, which has reduced the number of defects.

This approach does have a few flaws:

##### 1. Drift
TLA+ models and application code can drift over time if not properly maintained. The model becomes another asset to maintain, which in the absence of a coding agent becomes massively impractical. I save all my decisions and rules in documentation files in plain English, easily able to be read by people and agents so that the model is merely reflecting what I have written down as decisions. The combination of the TLA+ model and documentation files makes it easier for agents to build the application code, and audit it against the model and my written decisions.

##### 2. Cheating
As we discussed earlier, agents can cheat the TLA+ model spec just like when we wrote tests in Layer 1. You still have to read the spec and verify that it matches reality. It is very easy for an agent to edit the model and weaken a rule (invariant) you define.

##### 3. Garbage In, Garbage Out
The model can only check violations of the rules (invariants) you define. If you don’t accurately model your intent and real-world failure points (i.e. networks, partitions, etc) then TLC will “pass”, but there are still flaws. Oftentimes agents can help with this but it still is up to you.

##### 4. State-Space Explosion
If you or an agent's models grow too large, the “state space” (which is all the states and transitions in a TLA+ model) can grow too large to verify, usually when your machine runs out of memory. You can mitigate this by modeling smaller parts in detail, and abstracting them in larger systems. There can be gaps with this approach.

##### 5. Don’t Use a Hammer When You Need a Screwdriver
This form of formal verification shines in concurrent workloads, state machines (like checkout, auth flows, etc.), and distributed workloads. Simple CRUD apps do not need formal verification, and using it in the wrong projects introduces extra overhead that’s simply not needed.

### My (Pragmatic) Take

Stepping back, the first three together are idea of a deterministic harness.

Strict types, linters, TDD, mutation testing, TLA+ / TLC all exist to prove that code you test works as intended by checking a defined set of rules. When used correctly and tastefully, they are checkpoints that control the velocity of AI-led coding, and prevent a codebase from decaying into an AI slop mess.

Each of the tools has a specific time and place they should be used. I typically use this generalized high level approach:
1. Integration & E2E tests are used on every production application.
2. Formal verification is saved for complex and high-stakes state machines, such as distributed workloads and complex data ingestion systems, where edge cases are expensive to fix in production.

None of the tools tell you what rules need to be established in the first place and each approach has risks of gamification, over-engineering, weak or non-existent tests, and so on. The existence (or absence) of any rule or test is a judgment call, requiring careful analysis of the problem you have in front of you, and whether the system you are verifying is even the right thing to build.

Deterministic tools tell you your code *works*. They cannot tell you if it’s *good*.

![Layer 4: Human Taste](https://data.jacklabbe.com/blog/on-ai-code-quality/layer-4.png)

### Layer 4: Human Taste

The "Invisible Quality Bar" is real. I mentioned it earlier, and I glossed over it by saying it applies to more than just UI design. Every testing layer we just walked through is ultimately bound by where your bar is.

This layer is where you should spend most of your time, or at least initially. It's necessary to evaluate from all angles including reading the code, reviewing application logic, documenting and whiteboarding your understanding of the current/new system or the problem and its constraints. Is the code actually maintainable or readable by a human six months from now? Did an agent over-engineer a simple problem just to make a test pass or cover a [frivolous edge case](https://youtu.be/z2m8RI1upl4?t=288)? Answering those questions is what separates real production systems from AI slop.

Ultimately your taste and direction are what take a project from mediocre at best to truly transformational. In a world where AI can do more and more, ensuring you remain in control of the parts of building software will allow you to ship better software in less time.

## Closing the Loop

We have come a long way from 2021 tab-autocomplete. The bottleneck in software engineering has shifted from how fast you can write code, to how well you can direct AI agents, verify their work, and decide what is actually good enough to ship.

Every layer in this stack is meant to be an additional piece added **only as needed**. Starting with the basics of Layer 1, tuning and tweaking as you work through your problems. Once edge cases or situations require Layers 2 and 3 occur, only then add those layers (and their additional complexity). This avoids bloat, over-engineering, and certain issues that arise with more layers.

What is important throughout the development process now is the requirement for a solid Layer 4, Human Taste. This is the hardest Layer to get right, and should require the most amount of attention from you. If you implement these in your project correctly, you can fully trust Layers 1 through 3, and focus fully on Layer 4 (or even some optimizations within Layer 4 to help you do your best work). 

Avoiding slop is the most critical part of this entire methodology. Letting AI agents run without guardrails, or relying entirely on those guardrails and offloading your judgement will lead to slop. As AI takes on more of the implementation, staying in control of the harness, the architecture, and the quality bar is how you ship production software—better and faster than before.


> Edit Note 1: I adapted many of these ideas from others in the AI space, namely Lauren Tan, Theo Browne, Matt Pocock, Thariq Shihipar, and others. Over time as I tinkered and tested different ideas in my day-to-day work, I slowly built up this system I use. It’s not perfect, and I hope over time it becomes less complex. Models are constantly absorbing capabilities previously engineers had to create themselves. In the long run, I wouldn’t be surprised if interfaces like Muse, Grok Bot, Dots, and Duet be the main way most users interact with AI, whereas systems with more fine knobs and dials are how engineers interact with AI.