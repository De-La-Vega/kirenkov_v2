---
title: "A parked idea in the backlog isn't free"
slug: a-parked-idea-in-the-backlog-isnt-free
date: 2026-11-25
lang: en
tags: ["product", "backlog"]
description: "Some decisions cost more in the backlog than they would cost to test."
cover: /media/articles/a-parked-idea-in-the-backlog-isnt-free.jpg
published: true
original:
  linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7531281081359228928/
crossposts:
  devto: { url: https://dev.to/vitaliy_kirenkov/a-parked-idea-in-the-backlog-isnt-free-1kan, publishes: 2027-01-13 }
  medium: { url: https://vitaliy-kirenkov.medium.com/87be3abfd648, publishes: 2027-01-13 }
---
Some decisions cost more in the backlog than they would cost to test.

Early in one of my projects my colleague Subhi Mukbel suggested generating the frontend types from the API specification, so that the frontend and the backend cannot drift apart. He had a specific library in mind: Hey API, an open-source generator that turns an OpenAPI specification into TypeScript code. I was deep in other work at the time. I gave the library a quick look, did not give it much weight, and the idea went to the backlog.

We had no check that kept the two sides in sync. Features kept shipping, and every now and then a bug ticket came in: the frontend and the backend no longer agreed on a contract.

At some point we decided to close the gap ourselves. A script on each side produces a snapshot of the OpenAPI specification, and every pull request verifies that the two match. While we were building it, Subhi brought the library up again. This time I looked properly, and I had doubts. I expected a project with many special cases to need a lot of custom logic on top of generated code, logic that a regeneration could overwrite. The doubt was reasonable, but we never tested it. Our own check works.

Only later did I see the real cost. I went through our closed tickets and sorted the bugs by cause. Contract mismatches turned up far more often than I had thought. They came at irregular intervals and landed on different engineers, so each one looked like a one-off.

Looking back, a short experiment on one module at the very start would have answered the question. Whatever the answer, the decision would have been made much earlier, and some of those defects might never have appeared.

So now, when an idea goes to the backlog, I ask what problem it was meant to solve and how often that problem actually shows up. A parked idea looks free, but the problem keeps costing you while it waits. And when that cost is spread across months and people, you only see it if you go looking.
