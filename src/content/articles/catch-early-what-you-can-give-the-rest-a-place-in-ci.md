---
title: "Catch early what you can. Give the rest a place in CI"
slug: catch-early-what-you-can-give-the-rest-a-place-in-ci
date: 2026-10-21
lang: en
tags: ["ci", "code-quality", "testing"]
description: "I stopped asking whether a piece of code is good. I ask what kinds of mistakes can get through, and what stops each one."
cover: /media/articles/catch-early-what-you-can-give-the-rest-a-place-in-ci.jpg
published: true
original:
  linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7518597482478600193/
crossposts:
  devto: { url: https://dev.to/vitaliy_kirenkov/catch-early-what-you-can-give-the-rest-a-place-in-ci-225d, publishes: 2027-01-01 }
  medium: { url: https://vitaliy-kirenkov.medium.com/06eeea1785c3, publishes: 2027-01-01 }
---
I stopped asking whether a piece of code is good. I ask what kinds of mistakes can get through, and what stops each one.

I try to catch everything I can before the code leaves my machine. Some things cannot be caught there, and they get a place in CI.

The tools I name below come from the stack I work with: a TypeScript frontend and a Python backend. They are common choices, not the only ones. On another stack the names change and the categories stay.

What the early checks catch:

Style drift. A formatter and a linter: Prettier and ESLint on the frontend, Ruff on the backend.

Wrong shapes. The TypeScript compiler.

Obviously broken behaviour. The unit tests related to the files that changed, on Vitest and pytest.

What they cannot catch:

Code that passes every rule and is still hard to read. It is one of the most common problems I see, and a linter out of the box does not measure it. A static analysis platform such as SonarQube does. It scores cognitive complexity, which is how hard a function is to follow, along with the coverage and duplication of new code.

Behaviour across components. An integration lane against real dependencies, and end-to-end flows in a tool like Playwright.

Frontend and backend drifting apart. A snapshot of the OpenAPI specification, compared on both sides.

And security. Whether you run the project inside your own organisation or build it for a client, it is good practice to use dedicated tools that check the code for safety and not only for quality.

A vulnerable dependency or a leaked secret. A dependency audit and a secret scan on every pull request. npm audit and pip-audit cover the basics, and Snyk, Trivy and Gitleaks are widely used here.

A vulnerable running application. A dynamic scan before a release. OWASP ZAP is the usual open-source option, and Burp Suite is the commercial one.

Two rules hold the set together.

First, every tool answers one question. If two different tools answer the same one, one of them goes.

Second, the cheaper the check, the earlier it runs.

None of these tools is new, but much more depends on them now. When people wrote all the code, these tools were a safety net. Now that agents write much of it, the tools do most of the reviewing, and I spend my attention on what none of them can see.
