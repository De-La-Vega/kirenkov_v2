---
title: "I don't trust the agent's code. I trust the three gates it has to pass"
slug: i-dont-trust-the-agents-code-i-trust-the-three-gates-it-has-to-pass
date: 2026-10-08
lang: en
tags: ["ai-agents", "code-quality", "ci"]
description: "People ask me how I can trust code that an agent wrote. I don't. I trust the gates it has to pass."
cover: /media/articles/i-dont-trust-the-agents-code-i-trust-the-three-gates-it-has-to-pass.jpg
published: true
original:
  linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7513704745002483713/
crossposts:
  devto: { url: https://dev.to/vitaliy_kirenkov/i-dont-trust-the-agents-code-i-trust-the-three-gates-it-has-to-pass-4k2c, publishes: 2026-12-28 }
  medium: { url: https://vitaliy-kirenkov.medium.com/4ad52c4d0f06, publishes: 2026-12-28 }
---
People ask me how I can trust code that an agent wrote. I don't. I trust the gates it has to pass.

In my work today agents write most of the implementation. The main effect is that far more changes go through the pipeline. So the pipeline had to become the place where trust is built. We ended up with three gates, and each has exactly one job.

Gate one is the local machine. A smoke test under a minute: formatting, linting, types, and only the tests related to the files that changed. Its job is to catch the obvious before anyone waits for anything.

Gate two is the pull request. This is the real barrier. It repeats the quick checks from gate one, because a local hook can be skipped, and adds what a local run cannot do: all unit and integration tests, end-to-end tests on mocked services, a dependency audit, a secret scan, a contract check between the frontend and the backend, and a quality gate, all running as parallel lanes. Its job is to say yes or no.

Gate three is the merge. Build and deploy. Nothing is tested again, because gate two already answered.

Everything slow runs at night: end-to-end tests against the live system and the whole suite with real dependencies. Nothing there blocks a merge. But someone gets told when it fails, because a red nightly run that nobody sees is worse than no nightly run at all.

One more rule holds it together: the check that fails most often runs first and says why it failed.

One example from one of my projects. The frontend and the backend lived in separate repositories, each with its own description of the same API. Every pull request in each repository was green. And still, from time to time, a bug surfaced about the two sides not matching. Each one looked like a one-off. Only later, going back through the tickets, could you see it was the same problem repeating, at intervals irregular enough that it never started a discussion. The fix is a contract snapshot compared on both sides on every pull request, failing on a mismatch. Looking back, I would put that check in at the start of any new project.

What stays with me as the lead comes before any of this. The architecture and the boundaries between modules are set before a feature is implemented. The gates check the code against them. They do not design the system.

The agent works fast, and the gates are the reason I can let it.
