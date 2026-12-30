---
title: "AI built the prototype. AI rebuilt it. I held the plan"
slug: ai-built-the-prototype-ai-rebuilt-it-i-held-the-plan
date: 2026-11-11
lang: en
tags: ["ai-agents", "prototyping"]
description: "AI made prototypes cheap. It did not make products cheap."
cover: /media/articles/ai-built-the-prototype-ai-rebuilt-it-i-held-the-plan.jpg
published: true
original:
  linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7526208172412551169/
crossposts:
  devto: { url: https://dev.to/vitaliy_kirenkov/ai-built-the-prototype-ai-rebuilt-it-i-held-the-plan-36cc, publishes: 2027-01-08 }
  medium: { url: https://vitaliy-kirenkov.medium.com/b29f57cfd9a3, publishes: 2027-01-08 }
---
AI made prototypes cheap. It did not make products cheap.

Not long ago, a proof of concept was an investment made before anyone had committed. A small team would spend a good while turning an idea into something the client and their subject-matter experts could see and react to. Until the client committed, the company was paying for that work itself, and if that never happened, the money was gone. Yet without it there was nothing to commit to.

AI tools have changed the price of that step. A working prototype now takes a fraction of the time it used to, so being wrong costs much less. The catch is in quality and planning, and I saw it up close.

One product I worked on started as a prototype in Lovable, an AI app builder, and that was the right call. There was nothing confidential in it, so a generator was a safe place to try the idea. Very quickly it gave us something real to show: screens, flows, a working database, and code in a repository we owned. The idea was tested and the product got a green light.

That was also the moment the prototype stopped being enough. An enterprise product needs things a prototype never has: secrets management, security checks, tests, pipelines, a structure that survives growth.

And there was a quieter problem. A prototype grows one request at a time, and each request is about the screen in front of you. Two tables that looked identical were built in two different ways: one from a shared component, the other from utility classes written in place. Any AI tool will do this when nobody holds a plan for the whole product.

I rebuilt the foundation in about a month, with agents as well. The difference was the plan, and I held it. I never asked for "fix this page". I went top-down, one layer per plan:
- layout: one page pattern, the main operations on the page, the supporting ones in dialogs
- data: mocks lived in components, pages and the API layer; they all moved to the API layer, so the app runs fully on mocks or against the real backend
- one place to handle errors, and one shape for every server response
- tests for each layer, and checks before every commit and push
- only then shared components and utilities

After each plan came several rounds of checking, because the cases that looked the same and were built differently kept turning up.

I knew the foundation was ready when there was nothing left to extract, and the team could build features instead of fixing the ground under them.

Writing everything from scratch would have been faster only with complete requirements and design on day one. That is waterfall, and for some products it is the right approach. This was not one of them: the requirements were still forming, and the prototype is how we found them.

If I started again, I would do the same: build the prototype fast and get the idea approved, then plan the foundation before anyone adds another feature. The agents did most of the typing. The plan was the one part I could not hand over.
