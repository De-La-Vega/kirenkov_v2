---
title: "A closed bug is not a solved problem"
slug: a-closed-bug-is-not-a-solved-problem
date: 2026-12-23
lang: en
tags: ["qa", "bugs", "process"]
description: "Every bug ticket gets closed eventually. A fair share of them come back."
cover: /media/articles/a-closed-bug-is-not-a-solved-problem.jpg
published: true
original:
  linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7541427389453692929/
crossposts:
  devto: { url: https://dev.to/vitaliy_kirenkov/a-closed-bug-is-not-a-solved-problem-2673, publishes: 2027-01-22 }
  medium: { url: https://vitaliy-kirenkov.medium.com/9a2a35e915b2, publishes: 2027-01-22 }
---
Every bug ticket gets closed eventually. A fair share of them come back.

Bugs are a normal part of any product. QA finds new ones every cycle, some get fixed the same day, and others wait in the backlog for a quieter sprint (spoiler: it never comes). Then one day you open the list and it's long. And a few of the tickets give you that familiar feeling: I've fixed this before.

That feeling is worth checking. So every 2 or 3 months I go through the closed bugs, not the open ones.

Step 1 is the audit. I export every ticket with the bug label for the period and sort them by domain. The "Pareto rule" says 20% of causes give 80% of the effect. In my audits it's never that neat, but the skew is real: out of 12+ domains, 3 or 4 usually hold about 60% of all bugs. That's where to look first.

Step 2 is one question per cluster: did we fix the root cause, or only the symptom? Time zones are a typical class. The tickets get closed. The cause behind them stays.

Fixing the cause is half the job. The other half is a guardrail that keeps the whole class out. My rule: a bug ticket gets at least 2 tests. Test 1 is written before the fix, and it has to fail: that's how I know it catches the bug. Then the fix, and the same test goes green. Test 2 covers the root cause, or the neighbouring feature that works the same way, so I know it holds there too.

Not every bug reproduces locally. So closed tickets also get a round on a deployed environment. It doesn't have to happen right after the merge: 24 hours of fixes can pile up and get checked by a nightly run on the dev server.

We write every class down in one list. Over time that list should only get shorter. Never longer.

I run all of this spec-first. Principles first, then the spec, then a plan, then tasks, and before anything is built, a cross-check that no rule contradicts another and nothing's missing. An audit like this touches many modules at once, and without a written spec it turns into a pile of patches.

A closed ticket tells you the symptom is gone. Only an audit tells you whether the cause went with it.
