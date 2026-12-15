---
title: "VkusVill Product Case: Return Analytics, A/B Pilot Design & Financial Model"
lang: "en"
slugKey: "vkusvill-service-recovery"
date: 2026-12-06
period: "October – December 2026"
role: "Data Analyst · 5-Person Central University Team with VkusVill"
domain: "product"
keyMetric: "3,449 reviews + 1,337 complaints · 3-year NPV +40.3M RUB · ROI 210%"
stack: ["Data Analysis", "A/B Experiment Design", "Financial Modeling", "Python", "Excel", "Statistics"]
github: "https://github.com/ermolaevdi/vkusvill-service-recovery-analytics"
summary: "Personally owned data analysis and unit economics in the VkusVill online delivery service-recovery case: cleaned 3,449 customer reviews plus 1,337 return complaints across 113,326 Yandex Maps reviews, defined A/B pilot stop/go metrics, and built a 3-scenario financial model."
cover: "/images/lab/vkusvill-mvp-cover.png"
featured: true
order: 2
---

## Project Context & My Personal Ownership (Data Analyst)

Inside Central University's Business Studio, a **5-person team** partnered with **VkusVill** on **service recovery in online grocery delivery**: protecting post-incident retention after late or damaged deliveries without eroding margin on blanket promo codes. Because this case did not center on training neural networks, I stepped into the **Data Analyst** role and owned the empirical data audit, experiment design, and financial modeling.

To separate my personal contribution from team deliverables:
- **What I personally owned:** cleaning and categorizing customer text reviews, auditing external return complaints on Yandex Maps, authoring the QA-verified defective-batch recall initiative passport, designing the A/B pilot and stop/go metrics, and building the complete 3-scenario Excel financial model.
- **What the rest of the 5-person team delivered:** 36 customer interviews, support hotline mapping, the proactive delay alert and operator AI hint card mechanics, and the clickable web MVP prototype.

## What I Built Independently

### 1. Customer Review Cleaning & Return Complaint Audit
- Cleaned and categorized **3,449 customer reviews** by operational failure mode and churn drivers.
- Independently audited **1,337 return complaints across 113,326 Yandex Maps reviews** to cross-check product-defect frequency and refund friction on an external dataset.
- Authored the **initiative passport for QA-verified defective-batch recall** with automatic refunds for affected buyers, stopping preventable churn before customers open complaints.

### 2. Statistical A/B Pilot Design & Stop/Go Guardrails
To validate causal impact before scaling, I defined the experimental framework:
- **4 controlled <span class="term" data-term="A/B test" data-tip="Controlled experiment splitting traffic 50/50 between the new flow and baseline to measure true causal impact.">A/B tests</span>** (`50/50` split, `80%` <span class="term" data-term="Statistical power (80%)" data-tip="Probability of detecting a genuine improvement when it exists – 80% is the standard analytics benchmark.">statistical power</span>, `α = 5%`);
- **Primary & guardrail (stop/go) metrics:** **30 / 60 / 90-day post-failure retention**, `CSAT`, order contribution margin, and cancellation rate.

### 3. 3-Scenario Financial Model & Sensitivity Analysis
I independently built a **3-scenario Excel financial model** (conservative, base, optimistic) calibrated on **147.5M annual online orders**, including a **24-month Free Cash Flow (`FCF`) forecast**, a **`5×5` sensitivity matrix**, and breakeven analysis anchored on a **16-week, 2-store pilot**:
- Year-1 operating profit: **`+22.3M RUB`**;
- Steady-state operating profit (Year 2+): **`+46.4M RUB/year`**;
- 3-year **<span class="term" data-term="NPV (Net Present Value)" data-tip="Discounted 3-year cash value created minus upfront and operating investments. Positive NPV confirms real economic value.">NPV</span>**: **`+40.3M RUB`**;
- **ROI**: **`210%`**;
- Payback period: **`18.5 months`**.

## Team MVP Prototype Context

To demonstrate all three recovery flows to VkusVill stakeholders (including the defective-batch recall initiative I authored alongside the team's delay alert and operator AI assist card), the team built an interactive web prototype connecting customer and support screens:

<div class="mvp-screen-grid">
  <figure>
    <img src="/images/lab/vkusvill-mvp-orders.png" alt="My Orders hub in the VkusVill MVP showing active delivery incidents" loading="lazy" />
    <figcaption><strong>1. Customer order hub.</strong> Active delivery issues surface immediately without forcing a support call.</figcaption>
  </figure>
  <figure>
    <img src="/images/lab/vkusvill-mvp-delay.png" alt="Proactive 30-minute delivery delay alert with direct compensation button" loading="lazy" />
    <figcaption><strong>2. Proactive 15+ minute delay alert.</strong> Updates the delivery window and opens compensation before the customer messages support.</figcaption>
  </figure>
  <figure>
    <img src="/images/lab/vkusvill-mvp-recall.png" alt="QA defective-batch recall notification with automatic card refund" loading="lazy" />
    <figcaption><strong>3. Targeted batch recall (my initiative).</strong> Once QA flags a defective batch, affected buyers receive a warning and an automatic card refund.</figcaption>
  </figure>
  <figure>
    <img src="/images/lab/vkusvill-mvp-operator-ai.png" alt="Support operator screen featuring the structured AI assistant hint card" loading="lazy" />
    <figcaption><strong>4. Operator screen with AI hint card.</strong> Surfaces order context, contact history, and compensation options without exposing upset buyers to an autonomous chatbot.</figcaption>
  </figure>
</div>

## Why This Complements ML & Data Science Work

Applied models and product changes only matter when their impact holds up in controlled experiments and unit economics. Text-data auditing, A/B power calculations, and sensitivity matrices build the exact statistical rigor needed for honest ML evaluation. Full analytical materials and model structure are in the [GitHub repository](https://github.com/ermolaevdi/vkusvill-service-recovery-analytics).
