---
title: "Auditing 811 frames by hand beat swapping the detector architecture"
lang: "en"
slugKey: "data-audit-beats-architecture-swap"
date: 2026-11-25
category: "cv-ml"
verdict: "adopt"
summary: "When an object detector misses targets, the reflex is to grab a larger network. Cleaning labels and fixing video-clip leakage gave a much bigger jump with zero latency penalty."
readingTime: 3
featured: true
---

When a computer vision model misses targets, the first instinct is almost always to switch to a heavier architecture. On a robot, you do not have that luxury – doubling parameter count immediately hurts onboard frame rate.

While fine-tuning **YOLOX** for the Booster K1 robot camera (`544×448`), I had to keep the compact 889K-parameter ONNX network intact. Instead of swapping architectures, I sat down and reviewed all 811 frames myself:

- caught and removed 7 corrupted full-frame bounding boxes;
- rebuilt the `600 / 91 / 120` split in 30-frame contiguous blocks so consecutive frames never leaked between training and validation;
- added augmentations matching real robot motion: motion blur, Gaussian noise, HSV color shifts, and cutout;
- preserved prior robot-class accuracy across two-stage fine-tuning (5 epochs head warmup + 8 epochs full unfreeze) using frozen-teacher distillation and EMA (0.992).

Validation `mAP@0.50` jumped from `0.680` to `0.938` (`mAP@0.50:0.95` from `0.395` to `0.692`), and `Recall` went from `0.375` to `0.819`. On the held-out test set (`conf = 0.60`), it hit `mAP@0.50 = 0.996` (vs. `0.963` baseline), `F1 = 0.976`, and `2.7%` false positives on empty frames.

The takeaway I keep coming back to: before touching model size, inspect the 50 worst mistakes your current detector makes. Most of the time the bug is sitting in the data.
