---
title: "CosmosX Engineering Journal & Automated ML Research Digest Pipeline"
lang: "en"
slugKey: "cosmosx-ml-digest"
date: 2026-12-12
period: "2021–2026"
role: "Sole Author & Engineer · Python Data Pipeline & Astro 7 Static Stack"
domain: "cv-ml"
keyMetric: "5 research/engineering feeds · 27 domain keywords · automated build & link audit"
stack: ["Python", "RSS/Atom", "Astro 7", "TypeScript", "MDX"]
github: "https://github.com/ermolaevdi/cosmosx-site"
summary: "Independently built a Python RSS/Atom digest collector ranking updates from 5 robotics, CV, and ML feeds against 27 domain keywords, and migrated the bilingual engineering journal from WordPress to Astro 7 + TypeScript + MDX."
featured: true
order: 5
---

## Scope & Sole Ownership

I designed, implemented, and maintain every piece of this project **independently** – from the Python research-feed ingestion script to the bilingual Astro 7 architecture, technical glossary engine, and automated release checks. The goal was twofold: turn daily monitoring of robotics, computer vision, and ML releases into a clean scriptable workflow, and migrate CosmosX (running since 2021) off WordPress onto a fast, reproducible static stack.

## 1. Automated ML/Robotics Digest Pipeline (`radar_collector.py`)

Instead of manually scanning dozens of preprints and engineering posts every day, I built a Python ingestion and scoring script (`radar_collector.py`):
- **5 primary RSS/Atom feeds:** `arXiv cs.RO` (Robotics), `arXiv cs.CV` (Computer Vision), `Hugging Face`, `ROS Discourse`, and `Simon Willison`;
- **Domain scoring & output:** normalizes titles and abstracts, scores each entry against **27 curated robotics, CV, and applied ML keywords**, filters noise, and writes ranked daily Markdown candidate digests for manual editorial review;
- **Practical impact:** replaced manual browsing across five heterogeneous feeds with a single reproducible run producing a prioritized reading queue.

## 2. Static Journal Migration & Automated Build Verification

In parallel, I rebuilt `cosmosx.ru` from scratch:
- **WordPress to static Astro 7:** implemented synchronized `RU`/`EN` collections via the Astro 7 Content Layer (`glob()` + strict `zod` schemas), TypeScript, MDX, dual RSS feeds, and sitemap generation;
- **Context-aware ML glossary engine:** built an HTML-safe auto-annotator (`glossary.ts`) that skips headings, links, and code blocks while surfacing plain-language tooltips on technical terms;
- **Release audit script (`build_and_audit.py`):** runs the build, verifies zero broken internal links/images, checks for leaked raw LaTeX tokens and hosting-safe `.htaccess` rules, and packages the deployment archive automatically.

## Repository

The full site source code, `radar_collector.py` pipeline, and deployment scripts are published in the [GitHub repository](https://github.com/ermolaevdi/cosmosx-site).
