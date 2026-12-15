---
title: "How I use AI for study and code without letting my own skills rot"
lang: "en"
slugKey: "ai-tools-study-and-engineering"
date: 2026-12-14
category: "ai-tools"
verdict: "adopt"
summary: "Coding agents save dozens of hours, yet make it quietly easy to feel like you understood something when you only copied the output. Here is the line I draw."
readingTime: 3
featured: true
---

AI tools moved well beyond browser chat windows. Today an agent inside an IDE edits multiple files, writes a Dockerfile, builds plots, and digests a dense technical PDF in a minute. Ignoring them in 2026 makes no sense – they save real hours.

At the same time, going through my first semester at Central University – calculus, linear algebra, discrete mathematics, statistics, and engineering projects side by side – exposed the downside quickly. Let a model solve everything for you and you stop spotting subtle bugs, both on exams and in your own machine learning code.

I stick to a clear boundary:

- **Hand off to AI freely:** repetitive helper scripts, Docker and environment setup, plotting templates, quick tours of unfamiliar libraries, edge-case checks on code I wrote, and tightening English phrasing.
- **Do by hand myself:** problem framing, metric choices, dataset splits (train and val – an assistant can easily split video frames randomly and leak neighbors), inspecting model errors with my own eyes, and core math and statistics problems.

The most dangerous habit is accepting a working patch without knowing why it worked. In a small utility script that is harmless; in machine learning or analytics it quietly produces flattering offline numbers and broken real-world behavior.

My rule is short: automate the repetitive plumbing aggressively, but never outsource understanding the math or verifying the data.
