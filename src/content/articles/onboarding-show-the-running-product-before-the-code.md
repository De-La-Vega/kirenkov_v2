---
title: "Onboarding: show the running product before the code"
slug: onboarding-show-the-running-product-before-the-code
date: 2026-11-18
lang: en
tags: ["onboarding", "leadership"]
description: "Before a new engineer sees any code, I think they need to understand the product: why it exists, what is already built and where it is heading."
cover: /media/articles/onboarding-show-the-running-product-before-the-code.jpg
published: true
original:
  linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7528743819173928960/
crossposts:
  devto: { url: https://dev.to/vitaliy_kirenkov/onboarding-show-the-running-product-before-the-code-j1f, publishes: 2027-01-11 }
  medium: { url: https://vitaliy-kirenkov.medium.com/740b766bdcb5, publishes: 2027-01-11 }
---
Before a new engineer sees any code, I think they need to understand the product: why it exists, what is already built and where it is heading. The code is one detail of that picture. Once the picture is there, they know where to look.

I have brought people into teams built from zero, into project teams assembled for one client, and into a product already in motion. How I run onboarding depends on the role of the person joining, on who is already on the team and on the project itself. But it usually starts with one conversation, in my own words, and it covers the same ground.

First, the product itself, live. Why we build it, what is already built, which module is responsible for what, and where it goes next. A demo, not a diagram.

Second, the code: where things live, what is reusable, what is a module. If it helps, I sketch the layers: where the API layer sits, where the presentation layer is, where the data comes from.

Third, the rules of the team: how we name branches, our Definition of Ready and our Definition of Done. Small things, but nobody can guess them.

Only after that come the artifacts each role needs. A DevOps engineer, a full-stack developer and someone who builds agents look at very different things, and much of it is not a document at all.

The first task depends on the person. A small feature is a good start, because it points them at one module. Someone experienced can take a large task straight away.

How much help they need differs too. Some people need fifteen minutes on the task and then go on their own. With others I sit down and break the task into smaller steps together.

Either way, I know a person is in when their questions at planning change: they stop being abstract and become specific.

One thing is new: agents now work in the same repository, and they need another level of description. A person starts with the whole product and goes deeper once they pick up a task. An agent gets only that deeper level: a precise description of one feature, with no room to improvise. Rules and guides in the repository keep its code in line with ours. The agent is the hands that speed up the work. The engineer is still the head, and the high-level picture is what lets them write that description properly.
