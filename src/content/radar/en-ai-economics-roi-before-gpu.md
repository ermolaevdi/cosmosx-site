---
title: "Why you should run the economics before writing AI code"
lang: "en"
slugKey: "ai-economics-roi-before-gpu"
date: 2026-12-09
category: "ai-economics"
verdict: "adopt"
summary: "Why a modest AI hint card for human support agents often beats replacing first-line support with an autonomous chatbot."
readingTime: 3
featured: true
---

Many enterprise AI pilots quietly shut down after six months – not because the model was weak, but because nobody checked whether the unit economics actually made sense.

I saw this clearly during our Central University Business Studio project on **VkusVill** online delivery service recovery. Inside our 5-person team I personally owned data analysis and unit economics: I cleaned and categorized 3,449 customer reviews, audited 1,337 return complaints across 113,326 Yandex Maps reviews, and authored the QA-verified defective-batch recall passport (while teammates ran 36 customer interviews and mapped support hotline workflows).

The flashy pitch was obvious: replace first-line support with an autonomous AI chatbot. Looking closely at the numbers broke that idea fast:

1. **Mistakes in service recovery are expensive.** Someone who received spoiled groceries or a late order is already upset. One clumsy bot reply saves pennies in agent time while costing months of repeat orders.
2. **Assisting humans pays back cleaner.** Instead of replacing agents, we designed a simple AI assist card that pulls order context, past incidents, and a suggested compensation path while keeping a real person in charge of tone. Paired with proactive 15+ minute delay alerts, it fixes the core problem without brand risk.
3. **Prove impact before scaling.** I designed 4 <span class="term" data-term="A/B test" data-tip="Controlled experiments splitting users 50/50 between the new flow and the baseline to measure true causal impact.">A/B tests</span> (`50/50` split, `80%` <span class="term" data-term="Statistical power (80%)" data-tip="Probability of detecting a genuine improvement when one actually exists – 80% is the standard product-analytics benchmark.">power</span>, α = 5%) with stop/go guardrails on 30/60/90-day retention, CSAT, margin, and cancellations, and independently built a 3-scenario financial model anchored by a 16-week pilot across two stores.

In applied business problems, the winner is rarely the biggest model – it is the simplest workflow with a bounded failure cost and clear payback.
