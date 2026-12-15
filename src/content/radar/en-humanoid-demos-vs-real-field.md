---
title: "Why a humanoid in a demo video is not a humanoid on a real pitch"
lang: "en"
slugKey: "humanoid-demos-vs-real-field"
date: 2026-11-18
category: "robotics"
verdict: "watch"
summary: "Short clips make bipedal robotics look almost solved. Taking Booster K1 robots to RoboCup in Macao changes how you watch those videos."
readingTime: 3
featured: true
---

Almost every week brings another polished clip of a humanoid climbing stairs, folding clothes, or jogging across a lab. Watching those videos, it is easy to assume the hardest engineering problems are already behind us.

In November 2026, our Central University team competed alongside MIPT STARKIT at RoboCup Asia-Pacific in Macao with **Booster K1** humanoids. Once you put a robot on a real pitch, the bottlenecks that actually bite you look nothing like the headlines.

First, a walking robot's camera never stops shaking. During a quick turn, a moving ball smears into a grey streak and a detector trained on crisp frames goes blind. Second, venue lighting rarely matches the lab – turf glare and moving shadows trigger false positives quickly. Third, everything must run onboard in real time inside a tight compute budget.

In my area of ownership – onboard computer vision – what actually moved the needle was not switching to a trendier architecture. It was disciplined data work: I manually audited all 811 frames, removed 7 corrupted full-frame boxes, rebuilt a 30-frame block split (600 / 91 / 120) to prevent leakage, added camera-matched augmentations, and ran two-stage fine-tuning on a compact 889K-parameter YOLOX detector.

Now whenever I watch a flashy humanoid video, I ask three simple questions:

1. Is this one continuous take, and is a human driving off-camera via teleoperation?
2. Is the compute running onboard the robot or on a desktop GPU beside the stage?
3. What breaks when the lighting or floor friction shifts slightly?

Progress in robotics is very real – a couple of years ago a student team could not take a production humanoid like Booster K1 or Unitree G1 and run a full ROS 2 stack on it. Still, on the ground, quiet engineering discipline beats hype every time.
