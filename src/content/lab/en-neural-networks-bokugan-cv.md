---
title: "Computer Vision & Generative Models: CNN Classifiers to BokuGAN"
lang: "en"
slugKey: "neural-networks-bokugan-cv"
date: 2026-10-15
period: "2024–2026"
role: "Independent ML/CV Project · Sber School 21 & Personal Experiments"
domain: "cv-ml"
keyMetric: "33-Class Cyrillic CNN: 89.9% in 10 epochs · BokuGAN: 2,000 samples (224×224)"
stack: ["TensorFlow", "Keras", "OpenCV", "NumPy", "PyTorch"]
github: "https://github.com/ermolaevdi/cv-neural-networks-bokugan"
summary: "Independently built, trained, and diagnosed convolutional classifiers (89.9% on 33 handwritten Cyrillic letters, MNIST architecture ablation) and a convolutional GAN (BokuGAN, 224×224×3) resolving adversarial training divergence."
cover: "/images/lab/bokugan-1.png"
featured: true
order: 4
---

## Why Build and Debug Architectures from Scratch

I executed this project **100% independently** – from preprocessing and layer-level architecture design to diagnosing loss curves and resolving training divergence. My goal was research-oriented: observe first-hand how input normalization, regularization, and generator-discriminator balance govern convergence before moving to production PyTorch vision pipelines.

## 1. 33-Class Cyrillic CNN & MNIST Architecture Comparison

I independently designed and trained a convolutional neural network (CNN) in **TensorFlow/Keras** for 33-class handwritten Cyrillic letter recognition:
- **Architecture & regularization:** stacked `Conv2D` + `MaxPooling` blocks, `BatchNormalization` for stable intermediate activations, `Dropout` to curb overfitting, and pixel normalization;
- **Controlled MNIST benchmark:** compared a minimal baseline CNN against a tuned architecture to isolate the effect of normalization, depth, and regularization;
- **Measured outcome:** reached **`89.9%` accuracy in 10 epochs** across 33 handwritten Cyrillic classes with clean, stable convergence.

## 2. BokuGAN Convolutional GAN (`224×224×3`)

As my capstone project in Sber School 21's Fundamentals of Computer Vision program, I independently designed and trained a convolutional **GAN** synthesizing RGB graphic patterns at **`224×224×3`** resolution:
- **Generator:** maps a **100-dimensional latent noise vector** into a `224×224×3` image via **5 sequential** <span class="term" data-term="UpSampling2D + Conv2D" data-tip="UpSampling2D doubles spatial resolution while Conv2D learns textures and fine detail at each new scale.">`UpSampling2D` + `Conv2D`</span> blocks;
- **Discriminator:** convolutional network using `LeakyReLU` activations (preventing dead gradients) and `Dropout`, trained with `Adam`;
- **Experiment scale:** trained for **100 epochs**, generating **2,000 synthetic patterns**.

### Technical Problem Solved
Early training runs diverged: the discriminator saturated quickly, starving the generator of useful gradients and pushing outputs toward repetitive noise (`mode collapse`). By systematically tuning input normalization and discriminator regularization, I stabilized adversarial dynamics and achieved coherent, diverse generated patterns.

<div class="bokugan-grid">
  <img src="/images/lab/bokugan-1.png" alt="BokuGAN generated pattern sample 1" loading="lazy" />
  <img src="/images/lab/bokugan-2.png" alt="BokuGAN generated pattern sample 2" loading="lazy" />
  <img src="/images/lab/bokugan-3.png" alt="BokuGAN generated pattern sample 3" loading="lazy" />
</div>

## Direct Carry-Over to Applied Robotics Vision

Debugging normalization sensitivity, regularization, and unstable losses in TensorFlow/Keras built the foundation I immediately applied when reconstructing and fine-tuning **YOLOX** in PyTorch for the Booster K1 humanoid robot at RoboCup. Notebooks, model code, and generated samples are published in the [GitHub repository](https://github.com/ermolaevdi/cv-neural-networks-bokugan).
