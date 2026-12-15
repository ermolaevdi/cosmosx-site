---
title: "RoboCup Macao: onboard YOLOX ball detector on Booster K1 (ONNX to PyTorch and back)"
lang: "en"
slugKey: "robocup-macao-booster-k1"
date: 2026-11-28
period: "November 2026"
role: "CV/ML Engineer · Central University × STARKIT (MIPT), 3rd Place"
domain: "robotics"
keyMetric: "Val mAP@0.50: 0.680 → 0.938 · mAP@0.50:0.95: 0.395 → 0.692 · Test: 0.996"
stack: ["PyTorch", "ONNX", "YOLOX", "SimOTA", "Distillation", "ROS 2 Humble", "Docker"]
github: "https://github.com/ermolaevdi/robocup-booster-k1-yolox"
summary: "Personally owned the 811-frame dataset audit and onboard ball-detector fine-tuning for Booster K1 (544×448): reconstructed trainable PyTorch YOLOX directly from ONNX and raised Val Recall from 0.375 to 0.819."
cover: "/images/lab/robocup-trophy.jpg"
featured: true
order: 1
---

## Team Context vs. My Personal Ownership

In my first semester at Central University I passed selection into the humanoid soccer robotics team. Together with MIPT's **STARKIT**, we competed at the **RoboCup Asia-Pacific (RCAP) Macao Invitational Tournament** on **Booster K1** humanoids (ROS 2 Humble, Docker, B-Human stack) and placed **3rd**.

To separate team work from my individual contribution: the wider team owned robot behavior, field localization, bipedal locomotion, and B-Human stack integration in ROS 2 and Docker. **My personal responsibility** was end-to-end onboard ball-detector improvement for the **Booster K1 (`544×448`)** camera – dataset auditing, leakage-free splitting, reconstructing a trainable PyTorch model from ONNX, designing and running the fine-tuning pipeline, evaluating held-out metrics, and repacking the weights back into ONNX.

<div class="lab-media-grid">
  <figure>
    <img src="/images/lab/robocup-trophy.jpg" alt="3rd Place Trophy at RoboCup Asia-Pacific Macao 2026" loading="lazy" />
    <figcaption>3rd Place Trophy – RoboCup Asia-Pacific Macao Invitational 2026 (Humanoid Soccer League, Middle Division).</figcaption>
  </figure>
  <figure>
    <img src="/images/lab/robocup-venue.jpg" alt="RoboCup Asia-Pacific Macao 2026 venue" loading="lazy" />
    <figcaption>RCAP Macao 2026 tournament hall during team calibration and testing.</figcaption>
  </figure>
</div>

## Engineering Bottleneck

The baseline onboard detector existed only as a compiled <span class="term" data-term="ONNX" data-tip="Open Neural Network Exchange – portable inference format great for onboard deployment, though not directly trainable without rebuilding it in PyTorch.">ONNX</span> artifact without original PyTorch checkpoints or training code. Under real walking motion and hall glare, it missed most balls: baseline <span class="term" data-term="Recall" data-tip="Share of real targets detected. Recall = 0.375 meant over 60% of balls went undetected.">Val Recall</span> was **`0.375`**, <span class="term" data-term="mAP@0.50" data-tip="Mean Average Precision at 50% overlap on held-out validation frames.">Val mAP@0.50</span> was **`0.680`**, and strict `Val mAP@0.50:0.95` was **`0.395`**. Swapping in a heavier backbone was off the table because inference had to stay within the robot's real-time compute budget.

## What I Built Independently

### 1. Manual Audit of 811 Frames & Leakage-Free Block Splits
I inspected all **811 real robot camera frames** by hand and removed **7 corrupted full-frame bounding boxes** that were poisoning box-regression gradients. Next, instead of random frame splitting (which leaks near-duplicate consecutive video frames into validation), I partitioned the dataset into **30-frame contiguous blocks (`600 / 91 / 120` train / val / test)** so validation reflected true generalization to unseen game sequences.

### 2. Reconstructing Trainable PyTorch YOLOX from the ONNX Graph
Without original PyTorch weights, I reconstructed the **YOLOX** network (**889K parameters**, **113 `Conv2d` layers**) directly from the ONNX computation graph into a trainable PyTorch module and verified **`6.3 × 10⁻⁷` mean numerical parity** against the original ONNX runtime outputs. After fine-tuning, I packed the updated parameters back into a drop-in ONNX file for onboard inference.

### 3. Two-Stage Fine-Tuning Without Catastrophic Forgetting
A key research constraint was preserving accuracy on the robot class while adapting to tournament balls. I implemented a reproducible two-stage PyTorch training pipeline:
- **Stage 1 (5 epochs):** frozen backbone/neck, head warmup only;
- **Stage 2 (8 epochs):** full-network unfreeze with `AdamW`, `CosineAnnealing`, and differential learning rates;
- **Assignment & losses:** `SimOTA` dynamic label assignment paired with `CIoU` box loss and `BCE` objectness/classification loss;
- **Retention & stability:** <span class="term" data-term="Knowledge distillation" data-tip="A frozen teacher copy guides the student network on the robot class so fine-tuning on balls does not erase robot detection.">frozen-teacher distillation</span> on the robot class plus `EMA (0.992)` weight averaging;
- **Camera-physics augmentations:** scale/shift jitter, `HSV` lighting shifts, `motion blur`, Gaussian sensor noise, and `cutout`.

## Measured Results

Comparison of the baseline ONNX detector vs. my fine-tuned model on leakage-free held-out splits (test metrics evaluated at tuned confidence threshold `conf = 0.60`):

| Metric | Baseline ONNX | After My Fine-Tuning | Gain |
| :--- | :--- | :--- | :--- |
| Val mAP@0.50 | `0.680` | **`0.938`** | **`+0.258`** |
| Val mAP@0.50:0.95 | `0.395` | **`0.692`** | **`+0.297`** |
| Val Recall | `0.375` | **`0.819`** | **`+0.444`** |
| Test mAP@0.50 (`conf = 0.60`) | `0.963` | **`0.996`** | **`+0.033`** |
| Test <span class="term" data-term="F1 score" data-tip="Harmonic mean of Precision and Recall. F1 = 0.976 indicates minimal missed balls and very few false alarms.">F1</span> (`conf = 0.60`) | – | **`0.976`** | – |
| False Positives on empty frames | – | **`2.7%`** | – |

<figure>
  <img src="/images/lab/yolox-metrics.png" alt="YOLOX two-stage training dynamics and held-out Val/Test metrics" loading="lazy" />
  <figcaption>Two-stage training dynamics (5 epochs head warmup + 8 epochs full unfreeze) and held-out Val/Test comparison against the baseline ONNX detector.</figcaption>
</figure>

<figure>
  <img src="/images/lab/yolox-before-after.png" alt="Onboard Booster K1 camera frames before vs after YOLOX fine-tuning" loading="lazy" />
  <figcaption>Held-out Booster K1 camera frames (confidence ≥ 0.50): baseline ONNX misses the ball (left, 0.00–0.08), while my fine-tuned model locks onto ground truth (right, 0.82–0.89).</figcaption>
</figure>

## ML & Robotics Takeaway

Under real onboard compute limits, data discipline – removing corrupted labels, enforcing block-level splits, verifying numerical graph parity, and matching augmentations to camera physics – delivers far larger gains than swapping in heavier backbones. Full code, audit scripts, and training plots are published in the [GitHub repository](https://github.com/ermolaevdi/robocup-booster-k1-yolox).
